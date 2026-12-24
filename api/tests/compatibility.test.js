/**
 * Compares the global version (ergometer.js and ergometer.d.ts), which is made from the modules, with version 1.7.2, the last
 * version which was written in namespaces. The library must stay backwards compatible, new members are allowed.
 *
 * When something is changed on purpose in a new version, add it to INTENDED_CHANGES.
 */
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFile } = require("child_process");
const esbuild = require("esbuild");
const ts = require("typescript");
const h = require("./harness.js");
const { compile, describeGlobals } = require("./types.js");

const GLOBALS = ["ergometer", "bleCentral"];
const ESM = path.join(h.API, "lib", "esm", "index.js");
const CJS = path.join(h.API, "lib", "cjs", "index.js");
const NEW_TYPES = path.join(h.API, "lib", "ergometer.d.ts");
/** full names of types, members or csafe commands which are different from 1.7.2 on purpose */
const INTENDED_CHANGES = new Set([
    //declared with their own params interface instead of ICommandParamsBase, so onDataReceived is typed
    "ergometer.csafe.IBuffer#.getHeartRate",
    "ergometer.csafe.IBuffer#.getCadence",
    "ergometer.csafe.IBuffer#.getPace",
    "ergometer.csafe.IBuffer#.getPower",
    "ergometer.csafe.IBuffer#.getCalories",
    "ergometer.csafe.IBuffer#.getDistance",
    "ergometer.csafe.IBuffer#.getHorizontal",
    "ergometer.csafe.IBuffer#.getWork",
    "ergometer.csafe.IBuffer#.getWorkoutIntervalCount",
    "ergometer.csafe.IBuffer#.getWorkoutIntervalRestTime",
    "ergometer.csafe.IBuffer#.getWorkoutIntervalType",
    "ergometer.csafe.IBuffer#.getWorkoutState",
    "ergometer.csafe.IBuffer#.getWorkoutType",
    //0x60 was wrong, the Concept2 CSAFE spec uses 0xC0 for watt-minutes
    "ergometer.WorkoutDurationType.wattMin",
]);

function runtimeMembers(object, prefix, result = new Map()) {
    for (const name of Object.getOwnPropertyNames(object)) {
        if (["prototype", "length", "arguments", "caller", "__esModule"].includes(name)) continue;
        const descriptor = Object.getOwnPropertyDescriptor(object, name);
        const isPrototype = object.constructor && object.constructor.prototype === object;
        const value = isPrototype && descriptor.get ? undefined : object[name];
        result.set(`${prefix}.${name}`, isPrototype && descriptor.get ? `get${descriptor.set ? " set" : ""}` : typeof value === "object" || typeof value === "function" ? typeof value : JSON.stringify(value));
        if (typeof value === "function" && name !== "constructor") {
            runtimeMembers(value, `${prefix}.${name}`, result);
            if (/^class/.test(Function.prototype.toString.call(value))) runtimeMembers(value.prototype, `${prefix}.${name}#`, result);
        }
        else if (value && typeof value === "object" && !isPrototype && Object.getPrototypeOf(Object.getPrototypeOf(value) || {}) === null) runtimeMembers(value, `${prefix}.${name}`, result);
    }
    return result;
}

function differences(expected, actual) {
    return [...expected].filter(([name, value]) => actual.get(name) !== value && !INTENDED_CHANGES.has(name))
        .map(([name, value]) => `${name}\n  1.7.2: ${value}\n  now:   ${actual.get(name)}`);
}

/** the module version runs in its own process */
function runModules(file, scenario, argument) {
    return new Promise((resolve, reject) => execFile(process.execPath, [path.join(__dirname, "runModules.mjs"), file, scenario, JSON.stringify(argument ?? null)], { maxBuffer: 1e9 },
        (error, stdout) => error ? reject(error) : resolve(JSON.parse(stdout))));
}

/** run a scenario with 1.7.2 and with all new versions, returns [name of the version, result] */
/** fields which were added to the data of an event on purpose: they must be there, and are left out when comparing with 1.7.2 */
const ADDED_EVENT_FIELDS = {
    rowingAdditionalStatus1Event: ["ergMachineType"],
    rowingAdditionalSplitIntervalDataEvent: ["ergMachineType"],
    additionalWorkoutSummaryData2Event: ["gameId", "workoutVerified"],
};

function withoutAddedEventFields(events) {
    if (!Array.isArray(events)) return events;
    return events.map((event) => {
        const match = typeof event === "string" && /^(\S+) (\w+) (.*)$/s.exec(event);
        if (!match || !ADDED_EVENT_FIELDS[match[2]]) return event;
        const args = JSON.parse(match[3]);
        for (const field of ADDED_EVENT_FIELDS[match[2]]) {
            assert.ok(field in args[0], `${match[2]} has no ${field}`);
            delete args[0][field];
        }
        return `${match[1]} ${match[2]} ${JSON.stringify(args)}`;
    });
}

async function runVersions(scenario, argument) {
    const run = async (file) => {
        const clock = h.createClock();
        return JSON.parse(JSON.stringify(await h.runScenario(h.loadGlobal(file, clock).ergometer, clock, scenario, argument)));
    };
    const [expected, script, minified, modules, commonJs] = await Promise.all([run(h.OLD), run(h.NEW), run(h.MIN),
        runModules(ESM, scenario, argument), runModules(CJS, scenario, argument)]);
    return { expected, versions: Object.entries({ script, minified, modules, commonJs }).map(([name, result]) => [name, withoutAddedEventFields(result)]) };
}

function countEvents(events, name) {
    return events.filter((event) => event.includes(` ${name} `)).length;
}

test("type definitions contain everything of 1.7.2", () => {
    const expected = describeGlobals(path.join(__dirname, "baseline", "ergometer.d.ts"), GLOBALS);
    assert.ok(expected.size > 2000, `only ${expected.size} members found`);
    assert.deepStrictEqual(differences(expected, describeGlobals(NEW_TYPES, GLOBALS)), []);
});

for (const file of [h.NEW, h.MIN]) test(`${path.basename(file)} has all members of 1.7.2`, () => {
    const oldContext = h.loadGlobal(h.OLD), newContext = h.loadGlobal(file);
    for (const name of GLOBALS) {
        const expected = runtimeMembers(oldContext[name], name);
        assert.ok(expected.size > (name === "ergometer" ? 400 : 5), `only ${expected.size} members found in ${name}`);
        assert.deepStrictEqual(differences(expected, runtimeMembers(newContext[name], name)), []);
    }
});

for (const monitorClass of ["PerformanceMonitorBle", "PerformanceMonitorUsb"]) test(`csafe commands of ${monitorClass} are the same`, async () => {
    const { expected, versions } = await runVersions("commands", monitorClass);
    assert.ok(Object.keys(expected).length > 90, `only ${Object.keys(expected).length} commands`);
    for (const [name, result] of Object.entries(expected))
        assert.ok(result.sent || /does not fit/.test(result.rejected), `${name} is not sent: ${result.error || result.rejected}`);
    for (const [version, result] of versions)
        for (const name of Object.keys(expected)) if (!INTENDED_CHANGES.has(name))
            assert.deepStrictEqual(result[name], expected[name], `${version} ${name}`);
});

for (const multiplex of [false, true]) test(`a simulated monitor gives the same events (multiplex ${multiplex})`, async () => {
    const { expected, versions } = await runVersions("monitor", multiplex);
    for (const name of ["rowingGeneralStatusEvent", "rowingAdditionalStatus1Event", "rowingAdditionalStatus2Event", "rowingStrokeDataEvent", "rowingAdditionalStrokeDataEvent",
        "rowingSplitIntervalDataEvent", "rowingAdditionalSplitIntervalDataEvent", "workoutSummaryDataEvent", "additionalWorkoutSummaryDataEvent", "heartRateBeltInformationEvent", "powerCurveEvent"])
        assert.ok(countEvents(expected, name), `no ${name} in 1.7.2`);
    for (const [version, result] of versions) assert.deepStrictEqual(result, expected, version);
});

test("a simulated heart rate monitor gives the same events", async () => {
    const { expected, versions } = await runVersions("heartRate");
    assert.strictEqual(countEvents(expected, "heartRateDataEvent"), 32);
    for (const [version, result] of versions) assert.deepStrictEqual(result, expected, version);
});

test("the replay function gives the same events", async () => {
    const { expected, versions } = await runVersions("replay");
    assert.ok(countEvents(expected, "rowingStrokeDataEvent"), "no strokes in 1.7.2");
    for (const [version, result] of versions) assert.deepStrictEqual(result, expected, version);
});

const EXTENSION = `
    namespace ergometer.csafe {
        export interface ICommandMine extends ICommandParamsBase { value : number }
        export interface IBuffer { setMine(params : ICommandMine) : IBuffer; }
        registerStandardSet<ICommandMine>("setMine", 0x20, (params) => [params.value]);
    }
    namespace ergometer.mine { export const answer = 42; }
    var mineBuffer = new ergometer.PerformanceMonitorBle().newCsafeBuffer().setMine({ value : 7 });
    var mineResult = [ergometer.mine.answer, ergometer.WorkoutType.fixedCalorie, mineBuffer.rawCommands[0].data[0]];`;

test("an app can extend the global namespaces", () => {
    const { program, errors } = compile([NEW_TYPES], { "/app.ts": EXTENSION }, { noEmit: false });
    assert.deepStrictEqual(errors, []);
    let script;
    program.emit(program.getSourceFile("/app.ts"), (name, content) => { script = content; });
    const context = h.loadGlobal(h.NEW);
    vm.runInContext(script, context);
    assert.deepStrictEqual([...context.mineResult], [42, 10, 7]);
});

test("the global types can be used in an app which has imports", () => {
    const { errors } = compile([NEW_TYPES], { "/other.ts": "export const x = 1;", "/app.ts": `import { x } from "./other"; export const monitor = new ergometer.PerformanceMonitorUsb(); export const y = x + ergometer.LogLevel.debug;` });
    assert.deepStrictEqual(errors, []);
});

test("the modules can be imported, also file by file (isolatedModules)", async () => {
    const library = await import("../lib/esm/index.js");
    for (const name of ["PerformanceMonitorBle", "PerformanceMonitorUsb", "HeartRateMonitorBle", "WorkoutType", "csafe", "ble", "usb", "utils", "pubSub", "bleCentral"]) assert.ok(library[name], name);
    assert.strictEqual(library.WorkoutType.fixedCalorie, 10);
    const app = `import { PerformanceMonitorBle, WorkoutType, csafe } from "${path.join(h.API, "lib/esm/index.js")}";
        const buffer : csafe.IBuffer = new PerformanceMonitorBle().newCsafeBuffer().setWorkoutType({ value : WorkoutType.fixedCalorie });
        export default buffer;`;
    assert.deepStrictEqual(compile([], { "/app.ts": app }, { isolatedModules: true }).errors, []);
    const wrong = compile([], { "/app.ts": app.replace("setWorkoutType(", "setWrong(") }).errors;
    assert.strictEqual(wrong.length, 1); //checks that the types are really used
});

test("the package can be used with import and require", async () => {
    const names = Object.keys(await import("ergometer-js")).sort(); //the package can load itself by its name
    const required = require("ergometer-js");
    assert.ok(names.includes("PerformanceMonitorBle"));
    assert.deepStrictEqual(Object.keys(required).sort(), names);
    assert.strictEqual(required.WorkoutType.fixedCalorie, 10);
    const app = `import { PerformanceMonitorBle, WorkoutType, csafe } from "ergometer-js";
        export const buffer : csafe.IBuffer = new PerformanceMonitorBle().newCsafeBuffer().setWorkoutType({ value : WorkoutType.fixedCalorie });`;
    //.cts is compiled to require, .mts to import. The files must be in the package to find it by its name
    const options = { module: ts.ModuleKind.NodeNext, moduleResolution: ts.ModuleResolutionKind.NodeNext, strict: true };
    for (const extension of ["cts", "mts"]) assert.deepStrictEqual(compile([], { [path.join(h.API, `app.${extension}`)]: app }, options).errors, [], extension);
});

test("every csafe command has its own file, with the name of the command", async () => {
    const commands = path.join(h.API, "typescript", "ergometer", "csafe", "commands");
    const names = [];
    for (const folder of fs.readdirSync(commands, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name)) {
        const files = fs.readdirSync(path.join(commands, folder)).filter((file) => file !== "index.ts").map((file) => path.basename(file, ".ts"));
        const index = fs.readFileSync(path.join(commands, folder, "index.ts"), "utf8");
        assert.deepStrictEqual([...index.matchAll(/export \* from "\.\/(\w+)\.js";/g)].map((match) => match[1]).sort(), files.sort(), `${folder}/index.ts`);
        assert.ok(fs.readFileSync(path.join(commands, "index.ts"), "utf8").includes(`"./${folder}/index.js"`), folder);
        for (const file of files) {
            const text = fs.readFileSync(path.join(commands, folder, `${file}.ts`), "utf8");
            const registered = [...text.matchAll(/^registerStandard\w+(?:<.*>)?\("(\w+)"|^\s*buffer\.(\w+)\s*=/gm)].map((match) => match[1] || match[2]);
            assert.deepStrictEqual(registered, [file], `${folder}/${file}.ts`);
        }
        names.push(...files);
    }
    const buffer = new (require(CJS).PerformanceMonitorUsb)().newCsafeBuffer();
    const fixed = ["rawCommands", "send", "addRawCommand"];
    assert.deepStrictEqual(Object.keys(buffer).filter((name) => !fixed.includes(name)).sort(), names.sort());
});

test("a bundler leaves out unused code, but not the csafe commands", async () => {
    const bundle = async (code) => (await esbuild.build({ stdin: { contents: code, resolveDir: h.API }, bundle: true, minify: true, write: false, format: "iife", globalName: "app" })).outputFiles[0].text;
    const everything = await bundle(`export * from "ergometer-js"`);
    const expected = Object.keys(await h.runScenario(h.loadGlobal(h.OLD).ergometer, h.createClock(), "commands", "PerformanceMonitorUsb"));
    for (const [name, size] of [["PerformanceMonitorBle", 0.55], ["PerformanceMonitorUsb", 0.35]]) {
        const code = await bundle(`export { ${name} } from "ergometer-js"`);
        assert.ok(code.length < everything.length * size, `${name}: ${code.length} of ${everything.length}`);
        const context = vm.createContext({ console, ...h.createClock().globals });
        vm.runInContext(code, context);
        const buffer = new context.app[name]().newCsafeBuffer();
        for (const command of expected) assert.strictEqual(typeof buffer[command], "function", `${name} ${command}`);
    }
    for (const [name, size] of [["HeartRateMonitorBle", 0.15], ["WorkoutType", 0.01]]) {
        const code = await bundle(`export { ${name} } from "ergometer-js"`);
        assert.ok(code.length < everything.length * size, `${name}: ${code.length} of ${everything.length}`);
    }
});
