/**
 * DriverBleCentral (cordova-plugin-ble-central) tells when a notification is on, so a missing characteristic is an error.
 * Older plugins, and a plugin which does not confirm, keep the old behaviour: enableNotification resolves.
 * Runs in all builds: ergometer.js, ergometer.min.js, esm and cjs.
 */
const test = require("node:test");
const assert = require("node:assert");
const path = require("path");
const { execFile } = require("child_process");
const h = require("./harness.js");

const BUILDS = {
    script: h.NEW,
    minified: h.MIN,
    modules: path.join(h.API, "lib", "esm", "index.js"),
    commonJs: path.join(h.API, "lib", "cjs", "index.js")
};

function run(file, argument) {
    if (file === h.NEW || file === h.MIN) {
        const clock = h.createClock();
        const context = h.loadGlobal(file, clock);
        return h.runScenario(context.ergometer, clock, "bleCentralNotification", argument, (key, value) => { context[key] = value; })
            .then((result) => JSON.parse(JSON.stringify(result)));
    }
    return new Promise((resolve, reject) => execFile(process.execPath, [path.join(__dirname, "runModules.mjs"), file, "bleCentralNotification", JSON.stringify(argument)],
        (error, stdout) => error ? reject(error) : resolve(JSON.parse(stdout))));
}

async function forEachBuild(argument, expected) {
    for (const [name, file] of Object.entries(BUILDS)) assert.deepStrictEqual(await run(file, argument), expected, name);
}

test("resolves when the plugin says the notification is registered, the data is passed on", async () => {
    await forEachBuild({ plugin: "new", events: [{ at: 50, type: "registered" }, { at: 100, type: "data" }] },
        { resolved: 50, received: [[1, 2]] });
});

test("rejects when the characteristic is missing", async () => {
    await forEachBuild({ plugin: "new", events: [{ at: 50, type: "error" }] },
        { rejected: 50, error: "Characteristic ce06003d not found.", received: [] });
});

test("data before the registered event also resolves", async () => {
    await forEachBuild({ plugin: "new", events: [{ at: 50, type: "data" }] },
        { resolved: 50, received: [[1, 2]] });
});

test("resolves after the time limit when the plugin does not confirm, a later error is ignored", async () => {
    await forEachBuild({ plugin: "new", events: [{ at: 3000, type: "error" }] },
        { resolved: 2000, received: [] });
});

test("an older plugin resolves directly, as before", async () => {
    await forEachBuild({ plugin: "old", events: [{ at: 50, type: "error" }, { at: 100, type: "data" }] },
        { resolved: 0, received: [[1, 2]] });
});
