/** Makes a list of everything in type definitions, to compare two versions. */
const ts = require("typescript");

const OPTIONS = { target: ts.ScriptTarget.ES2015, module: ts.ModuleKind.ES2015, moduleResolution: ts.ModuleResolutionKind.Bundler, lib: ["lib.es2015.d.ts", "lib.dom.d.ts"], types: [], noEmit: true };
const FORMAT = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseFullyQualifiedType | ts.TypeFormatFlags.WriteArrowStyleSignature;

/** returns the errors of a program with extra (virtual) files */
function compile(files, virtual = {}, options = {}) {
    const all = { ...OPTIONS, ...options };
    const host = ts.createCompilerHost(all);
    const { fileExists, readFile, getSourceFile } = host;
    host.fileExists = (name) => name in virtual || fileExists(name);
    host.readFile = (name) => virtual[name] ?? readFile(name);
    host.getSourceFile = (name, language) => name in virtual ? ts.createSourceFile(name, virtual[name], language, true) : getSourceFile.call(host, name, language);
    const program = ts.createProgram([...files, ...Object.keys(virtual)], all, host);
    return { program, errors: ts.getPreEmitDiagnostics(program).map((d) => (d.file ? d.file.fileName + ": " : "") + ts.flattenDiagnosticMessageText(d.messageText, "\n")) };
}

/** full name => description, for all members of the given global namespaces */
function describeGlobals(fileName, globals) {
    const { program, errors } = compile([fileName]);
    if (errors.length) throw new Error(errors.join("\n"));
    const checker = program.getTypeChecker();
    const result = new Map();
    const inScope = checker.getSymbolsInScope(program.getSourceFile(fileName), ts.SymbolFlags.Namespace);
    const typeText = (type) => checker.typeToString(type, undefined, FORMAT);
    const signatureText = (signature) => checker.signatureToString(signature, undefined, FORMAT);

    const members = (prefix, type) => {
        for (const kind of [ts.SignatureKind.Call, ts.SignatureKind.Construct])
            checker.getSignaturesOfType(type, kind).forEach((s, i) => result.set(`${prefix}(${kind},${i})`, signatureText(s)));
        checker.getIndexInfosOfType(type).forEach((info) => result.set(`${prefix}[${typeText(info.keyType)}]`, typeText(info.type)));
        for (const member of checker.getPropertiesOfType(type)) {
            const declaration = member.declarations && member.declarations[0];
            if (!declaration || member.name === "prototype") continue;
            const modifiers = ts.getCombinedModifierFlags(declaration) & ~ts.ModifierFlags.Ambient & ~ts.ModifierFlags.Export;
            const accessors = member.flags & (ts.SymbolFlags.GetAccessor | ts.SymbolFlags.SetAccessor | ts.SymbolFlags.Optional | ts.SymbolFlags.Method);
            result.set(`${prefix}.${member.name}`, `${modifiers} ${accessors} ${typeText(checker.getTypeOfSymbol(member))}`);
        }
    };
    const walk = (symbol, prefix) => {
        for (const child of checker.getExportsOfModule(symbol)) {
            const name = `${prefix}.${child.name}`;
            //a namespace with values can also have blocks with only types (NamespaceModule), that makes no difference for its users
            const flags = child.flags & ts.SymbolFlags.ValueModule ? child.flags & ~ts.SymbolFlags.NamespaceModule : child.flags;
            const kind = flags & (ts.SymbolFlags.Class | ts.SymbolFlags.Interface | ts.SymbolFlags.Enum | ts.SymbolFlags.Function | ts.SymbolFlags.Variable | ts.SymbolFlags.TypeAlias | ts.SymbolFlags.Namespace);
            result.set(name, `kind ${kind}`);
            if (flags & ts.SymbolFlags.Namespace) walk(child, name);
            if (flags & ts.SymbolFlags.Enum) checker.getExportsOfModule(child).forEach((member) => result.set(`${name}.${member.name}`, String(checker.getConstantValue(member.valueDeclaration))));
            else if (flags & (ts.SymbolFlags.Class | ts.SymbolFlags.Interface)) {
                const type = checker.getDeclaredTypeOfSymbol(child);
                result.set(`${name}<>`, `${(type.typeParameters || []).map((p) => typeText(p) + " extends " + (p.getConstraint() ? typeText(p.getConstraint()) : ""))} : ${checker.getBaseTypes(type).map(typeText)}`);
                members(`${name}#`, type);
            }
            if (flags & ts.SymbolFlags.TypeAlias) result.set(`${name}=`, checker.typeToString(checker.getDeclaredTypeOfSymbol(child), undefined, FORMAT | ts.TypeFormatFlags.InTypeAlias));
            if (flags & (ts.SymbolFlags.Class | ts.SymbolFlags.Function | ts.SymbolFlags.Variable)) {
                const type = checker.getTypeOfSymbol(child);
                result.set(`${name}:`, typeText(type));
                if (type.flags & ts.TypeFlags.Object) members(name, type);
            }
        }
    };
    for (const global of globals) {
        const symbol = inScope.find((s) => s.name === global);
        if (!symbol) throw new Error(`global ${global} not found in ${fileName}`);
        walk(symbol, global);
    }
    return result;
}

module.exports = { compile, describeGlobals };
