/**
 * Builds the library, from the modules in api/typescript/ergometer:
 *
 *  api/lib/esm/**         modules, for use with import
 *  api/lib/cjs/**         the same modules, for use with require
 *  api/lib/ergometer.js   one script which sets the globals ergometer and bleCentral, for use with a script tag
 *  api/lib/ergometer.d.ts the type definitions of these globals
 *
 * usage: node api/scripts/build.js [--watch]
 */
const ts = require("typescript");
const esbuild = require("esbuild");
const fs = require("fs");
const path = require("path");
const { createGlobalTypes } = require("./globalTypes.js");

const API = path.join(__dirname, "..");
const CONFIG = path.join(API, "tsconfig.json");
const SOURCE = path.join(API, "typescript", "ergometer");
const LIB = path.join(API, "lib");
const ESM = path.join(LIB, "esm");
const CJS = path.join(LIB, "cjs");

const LICENSE = `/*!
 * ErgometerJS, https://github.com/tijmenvangulik/ErgometerJS
 * Copyright Tijmen van Gulik, licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */`;

const formatHost = {
    getCanonicalFileName: (name) => name,
    getCurrentDirectory: ts.sys.getCurrentDirectory,
    getNewLine: () => "\n"
};

function writeFile(fileName, content) {
    fs.mkdirSync(path.dirname(fileName), { recursive: true });
    fs.writeFileSync(fileName, content);
}

/** Only the files which register csafe commands do something when they are loaded, bundlers may leave out other unused files.
 *  Must be in the package.json next to the files, bundlers use the nearest one. */
const SIDE_EFFECTS = ["./csafe/commands/index.js", "./csafe/commands/*/*.js"];

/** Write the enums in a way that a bundler can leave out the enums which are not used:
 *     export var X = /* @__PURE__ *\/ (function (X) {...; return X; })({});
 *  The number of lines stays the same, because of the source map. */
function makeEnumsRemovable(name, content) {
    content = content.replace(/^export var (\w+);\n\(function \(\1\) \{\n([\s\S]*?)\n\}\)\(\1 \|\| \(\1 = \{\}\)\);$/gm,
        "export var $1 =\n/* @__PURE__ */ (function ($1) {\n$2\nreturn $1; })({});");
    if (/\|\| \(\w+ = \{\}\)\)/.test(content)) throw new Error(`${name}: the javascript of an enum has an unexpected form`);
    return content;
}

/** write the output of the typescript compiler as a directory with modules, returns the type definitions (module name => content) */
function writeModules(program, directory, type) {
    const types = new Map();
    fs.rmSync(directory, { recursive: true, force: true });
    program.emit(undefined, (fileName, content) => {
        const name = path.relative(program.getCompilerOptions().outDir, fileName);
        if (fileName.endsWith(".d.ts")) {
            types.set(name.split(path.sep).join("/").replace(/\.d\.ts$/, ""), content);
            //const enums can not be used by projects which compile file by file (vite, esbuild, babel).
            //The enums are in the javascript (preserveConstEnums), so a normal enum is correct.
            content = content.replace(/^(\s*(?:export )?(?:declare )?)const enum /gm, "$1enum ");
        }
        else if (type === "module" && fileName.endsWith(".js")) content = makeEnumsRemovable(name, content);
        writeFile(path.join(directory, name), content);
    });
    writeFile(path.join(directory, "package.json"), JSON.stringify({ type, sideEffects: SIDE_EFFECTS }, null, 2) + "\n");
    return types;
}

/** the same modules for require() */
function buildCommonJs(program) {
    const options = { ...program.getCompilerOptions(), module: ts.ModuleKind.CommonJS, moduleResolution: ts.ModuleResolutionKind.Node10, sourceMap: false, inlineSources: false };
    writeModules(ts.createProgram(program.getRootFileNames(), options), CJS, "commonjs");
}

/**
 * Bundle the modules to one script, every export of index.ts is a member of the global ergometer.
 *
 * In the modules the const enums are kept as normal enums. The global version is made from a separate compilation in memory
 * without them: the values are already inlined, and the enums make the script much bigger.
 */
function buildGlobal(program) {
    const files = new Map();
    const options = { ...program.getCompilerOptions(), preserveConstEnums: false, declaration: false, sourceMap: false, inlineSourceMap: true };
    ts.createProgram(program.getRootFileNames(), options).emit(undefined, (fileName, content) => files.set(path.normalize(fileName), content));

    return esbuild.build({
        entryPoints: [path.join(ESM, "index.js")],
        outfile: path.join(LIB, "ergometer.js"),
        bundle: true,
        format: "iife",
        globalName: "ergometer",
        banner: { js: LICENSE },
        footer: { js: "var bleCentral = ergometer.bleCentral;" },
        target: "es2015",
        keepNames: true, //esbuild and uglify rename some classes, keep the original name in constructor.name
        charset: "utf8",
        sourcemap: true,
        logLevel: "warning",
        plugins: [{
            name: "typescript-output",
            setup(build) {
                build.onLoad({ filter: /\.js$/ }, (args) => {
                    if (!files.has(args.path)) throw new Error("not compiled: " + args.path);
                    return { contents: files.get(args.path), loader: "js", resolveDir: path.dirname(args.path) };
                });
            }
        }]
    });
}

/** returns false when there are errors, nothing is written then */
async function build(program) {
    const errors = ts.getPreEmitDiagnostics(program);
    if (errors.length) {
        console.error(ts.formatDiagnosticsWithColorAndContext(errors, formatHost));
        return false;
    }
    const types = writeModules(program, ESM, "module");
    buildCommonJs(program);
    await buildGlobal(program);
    writeFile(path.join(LIB, "ergometer.d.ts"), createGlobalTypes(types));
    console.log(`${new Date().toLocaleTimeString()} ergometerjs build ready`);
    return true;
}

if (process.argv.includes("--watch")) {
    const host = ts.createWatchCompilerHost(CONFIG, {}, ts.sys, ts.createSemanticDiagnosticsBuilderProgram, () => {}, () => {});
    let running = Promise.resolve(); //one build at a time
    host.afterProgramCreate = (builder) => {
        running = running.then(() => build(builder.getProgram())).catch((e) => console.error(e)); //keep watching
    };
    ts.createWatchProgram(host);
}
else {
    const config = ts.getParsedCommandLineOfConfigFile(CONFIG, {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic: (d) => { throw new Error(ts.formatDiagnostic(d, formatHost)); } });
    build(ts.createProgram(config.fileNames, config.options)).then((success) => {
        if (!success) process.exitCode = 1;
    }).catch((e) => {
        console.error(e);
        process.exitCode = 1;
    });
}
