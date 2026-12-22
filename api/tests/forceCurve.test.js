/**
 * The force curve from the force curve data characteristic (0x003D) of the PM5 (powerCurveSource = ble),
 * tested with a simulated PM5 in all builds: ergometer.js, ergometer.min.js, esm and cjs.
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
const CSAFE = 0, BLE = 1;

function run(file, argument) {
    if (file === h.NEW || file === h.MIN) {
        const clock = h.createClock();
        return h.runScenario(h.loadGlobal(file, clock).ergometer, clock, "forceCurve", argument).then((result) => JSON.parse(JSON.stringify(result)));
    }
    return new Promise((resolve, reject) => execFile(process.execPath, [path.join(__dirname, "runModules.mjs"), file, "forceCurve", JSON.stringify(argument)],
        (error, stdout) => error ? reject(error) : resolve(JSON.parse(stdout))));
}

/** one notification: header (number of notifications of the curve, number of words), sequence number, words little endian */
function notification(count, sequence, words) {
    const bytes = [(count << 4) | words.length, sequence];
    for (const word of words) bytes.push(word & 0xff, word >> 8);
    return Buffer.from(bytes).toString("hex");
}

/** split a curve in notifications of at most 9 words, starting with sequence number firstSequence */
function curveNotifications(at, curve, firstSequence) {
    const parts = [];
    for (let i = 0; i < curve.length; i += 9) parts.push(curve.slice(i, i + 9));
    return parts.map((words, i) => ({ at: at + i * 10, hex: notification(parts.length, (firstSequence + i) & 0xff, words) }));
}

/** a general status notification with a stroke state, for the csafe force curve */
function generalStatus(at, strokeState) {
    const bytes = Array(19).fill(0);
    bytes[10] = strokeState;
    return { at, notify: "0031", hex: Buffer.from(bytes).toString("hex") };
}

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const LONG = range(1, 22).map((value) => value * 300); //3 notifications, also values above 255
const SHORT = [5, 300, 1000, 20];

async function forEachBuild(argument, check) {
    for (const [name, file] of Object.entries(BUILDS)) {
        const result = await run(file, argument);
        assert.ok(result.connected, name + ": the simulated monitor is connected");
        await check(result, name);
    }
}

test("by default the force curve comes from the characteristic, in all builds", async () => {
    await forEachBuild({ steps: [] }, (result, build) => assert.strictEqual(result.sourceInUse, BLE, build));
});

test("with powerCurveSource csafe the force curve is asked with csafe", async () => {
    await forEachBuild({ source: CSAFE, steps: [...curveNotifications(0, SHORT, 0), generalStatus(1000, 2), generalStatus(1500, 4)] }, (result, build) => {
        assert.strictEqual(result.sourceInUse, CSAFE, build);
        assert.deepStrictEqual(result.curves, [], build + ": the characteristic is not used");
        assert.ok(result.csafeRequests > 0, build + ": the force curve is asked with csafe");
    });
});

test("a force curve over several notifications is joined into one curve", async () => {
    await forEachBuild({ steps: [...curveNotifications(0, LONG, 0), ...curveNotifications(2000, SHORT, 0)] }, (result, build) => {
        assert.deepStrictEqual(result.curves.map((item) => item.curve), [LONG, SHORT], build);
        assert.ok(result.curves.every((item) => item.inUse === BLE), build);
        assert.strictEqual(result.csafeRequests, 0, build + ": no csafe force curve requests");
    });
});

test("curves directly after each other, with a running sequence number which wraps", async () => {
    await forEachBuild({ steps: [...curveNotifications(0, LONG, 254), ...curveNotifications(30, SHORT, 1)] }, (result, build) => {
        assert.deepStrictEqual(result.curves.map((item) => item.curve), [LONG, SHORT], build);
    });
});

test("a lost notification costs only that curve", async () => {
    const lost = curveNotifications(0, LONG, 10).filter((step, i) => i !== 1);
    await forEachBuild({ steps: [...lost, ...curveNotifications(1500, LONG, 13), ...curveNotifications(3000, SHORT, 16)] }, (result, build) => {
        assert.deepStrictEqual(result.curves.map((item) => item.curve), [LONG, SHORT], build);
    });
});

test("without the force curve characteristic (older firmware) csafe is used", async () => {
    await forEachBuild({ missing: ["003d"], steps: [generalStatus(0, 2), generalStatus(500, 4)] }, (result, build) => {
        assert.strictEqual(result.sourceInUse, CSAFE, build);
        assert.ok(result.csafeRequests > 0, build + ": the force curve is asked with csafe");
    });
});

test("in multiplex mode csafe is used", async () => {
    await forEachBuild({ multiplex: true, steps: [] }, (result, build) => {
        assert.strictEqual(result.sourceInUse, CSAFE, build);
    });
});

test("powerCurveSource can be switched while connected", async () => {
    const steps = [...curveNotifications(0, SHORT, 0), { at: 1000, source: CSAFE }, ...curveNotifications(2000, LONG, 1),
        generalStatus(3000, 2), generalStatus(3500, 4)];
    await forEachBuild({ steps }, (result, build) => {
        assert.deepStrictEqual(result.curves.map((item) => item.curve), [SHORT], build + ": no curve from the characteristic after switching to csafe");
        assert.strictEqual(result.sourceInUse, CSAFE, build);
        assert.ok(result.csafeRequests > 0, build + ": the force curve is asked with csafe");
    });
});
