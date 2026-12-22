/**
 * Makes the type definitions of the global version (ergometer.d.ts) from the type definitions of the modules.
 *
 * Every module is placed in the namespace it has in the global version:
 *    export declare class X      in csafe/command_core.d.ts
 * becomes
 *    declare namespace ergometer.csafe { class X }
 *
 * Real global namespaces are used (not "export as namespace ergometer"), because these can also be used in projects
 * which have imports, and because there are two globals: ergometer and bleCentral.
 */
const ts = require("typescript");
const path = require("path");

const ROOT = "ergometer";

/** The namespace of a file or directory with its subdirectories (without extension), everything else is in the root namespace.
 *  Must match the "export * as" lines in index.ts */
const NAMESPACES = {
    "utils": "ergometer.utils",
    "functionQueue": "ergometer.utils",
    "pubsub": "ergometer.pubSub",
    "csafe": "ergometer.csafe",
    "csafe/typedefinitions": "ergometer.csafe.defs",
    "ble": "ergometer.ble",
    "ble/DriverBleCentral": "bleCentral",
    "usb": "ergometer.usb"
};

function moduleNamespace(name) {
    for (; name !== "."; name = path.posix.dirname(name))
        if (NAMESPACES[name]) return NAMESPACES[name];
    return ROOT;
}

/** a name of namespace "target" can be used without prefix in the namespace "current" */
function isVisible(target, current) {
    return target === current || current.startsWith(target + ".");
}

/**
 * @param {string} name module name relative to the source directory, without extension
 * @param {string} text the content of the module .d.ts file
 * @returns {{namespace: string, content: string}}
 */
function convertModule(name, text) {
    const source = ts.createSourceFile(name + ".d.ts", text, ts.ScriptTarget.ES2015, true);
    const current = moduleNamespace(name);
    const resolve = (specifier) => path.posix.join(path.posix.dirname(name), specifier.text).replace(/(\/index)?\.js$/, "");
    const edits = []; // [start, end, new text]

    //the global name of everything which is imported
    const imported = new Map();
    for (const statement of source.statements) {
        if (!ts.isImportDeclaration(statement) || !statement.importClause) continue;
        const target = moduleNamespace(resolve(statement.moduleSpecifier));
        const bindings = statement.importClause.namedBindings;
        if (!bindings) throw new Error(`${name}: default imports are not supported`);
        if (ts.isNamespaceImport(bindings)) {
            const parent = target.split(".").slice(0, -1).join(".");
            const lastName = target.split(".").pop();
            const visible = lastName === bindings.name.text && (!parent || isVisible(parent, current));
            imported.set(bindings.name.text, visible ? lastName : target);
        }
        else for (const element of bindings.elements) {
            const original = (element.propertyName || element.name).text;
            imported.set(element.name.text, isVisible(target, current) ? original : target + "." + original);
        }
    }

    const visit = (node) => {
        if (ts.isImportTypeNode(node)) { // import("./file.js").Name
            const target = moduleNamespace(resolve(node.argument.literal));
            const end = node.qualifier ? node.qualifier.getStart() : node.end;
            edits.push([node.getStart(), end, node.qualifier ? target + "." : target]);
        }
        if (ts.isIdentifier(node) && imported.has(node.text)) {
            const parent = node.parent;
            const isReference = ts.isTypeReferenceNode(parent) || ts.isExpressionWithTypeArguments(parent) || ts.isTypeQueryNode(parent)
                || (ts.isQualifiedName(parent) && parent.left === node)
                || (ts.isPropertyAccessExpression(parent) && parent.expression === node);
            if (isReference && imported.get(node.text) !== node.text)
                edits.push([node.getStart(), node.end, imported.get(node.text)]);
        }
        ts.forEachChild(node, visit);
    };

    const getText = (node) => {
        const start = node.getFullStart();
        let result = text.slice(start, node.end);
        edits.filter((edit) => edit[0] >= start && edit[1] <= node.end).sort((a, b) => b[0] - a[0]).forEach((edit) => {
            result = result.slice(0, edit[0] - start) + edit[2] + result.slice(edit[1] - start);
        });
        return result.replace(/^\s*\n/, "").replace(/\s+$/, "");
    };
    const indent = (lines) => lines.replace(/^(?=.)/gm, "    ");

    const parts = [];
    for (const statement of source.statements) {
        if (ts.isImportDeclaration(statement) || ts.isExportDeclaration(statement)) {
            if (statement.exportClause && statement.exportClause.elements && statement.exportClause.elements.length)
                throw new Error(`${name}: "export { name }" is not supported, export the declaration`);
            continue;
        }
        visit(statement);
        //declare module "./file.js" { interface X } extends an interface of another module, namespaces are merged by typescript
        if (ts.isModuleDeclaration(statement) && ts.isStringLiteral(statement.name)) {
            if (moduleNamespace(resolve(statement.name)) !== current)
                throw new Error(`${name}: can only extend modules of the same namespace`);
            const unindent = (lines) => lines.replace(/^    /gm, "");
            statement.body.statements.forEach((child) => parts.push(unindent(getText(child))));
        }
        else {
            const isExported = (ts.getCombinedModifierFlags(statement) & ts.ModifierFlags.Export)
                || (statement.modifiers || []).some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword);
            if (!isExported) throw new Error(`${name}: a not exported type is used in the public api, please export it: ${statement.getText().slice(0, 80)}`);
            parts.push(getText(statement).replace(/^(\s*)export (declare )?/m, "$1"));
        }
    }
    return { namespace: current, content: parts.length ? indent(parts.join("\n")) + "\n" : "" };
}

/** @param {Map<string,string>} modules module name => content of its .d.ts file */
function createGlobalTypes(modules) {
    const blocks = [];
    for (const [name, text] of modules) {
        if (path.posix.basename(name) === "index") continue; //the index files only combine the other files
        const { namespace, content } = convertModule(name, text);
        if (!content) continue;
        const last = blocks[blocks.length - 1];
        if (last && last.namespace === namespace) last.content += content;
        else blocks.push({ namespace, content });
    }
    return blocks.map((block) => `declare namespace ${block.namespace} {\n${block.content}}\n`).join("");
}

module.exports = { createGlobalTypes };
