/** Helpers to run a build of the library in node, with a simulated clock and without an ergometer. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ts = require("typescript");

const API = path.join(__dirname, "..");
const ROOT = path.join(API, "..");

/** simulated clock: a replay of minutes runs in seconds and always gives the same result */
function createClock() {
    let now = 1000000, lastId = 0;
    let timers = [];
    class FakeDate extends Date {
        constructor(...args) { if (args.length) super(...args); else super(now); }
        static now() { return now; }
    }
    const clearTimeout = (id) => { timers = timers.filter((timer) => timer.id !== id); };
    const setTimeout = (func, duration) => {
        timers.push({ id: ++lastId, time: now + Math.max(1, duration || 0), func });
        return lastId;
    };
    return {
        globals: { Date: FakeDate, setTimeout, clearTimeout, window: { setTimeout, clearTimeout }, navigator: { bluetooth: {} } },
        time: () => now,
        /** run the timers until done() or until there are no timers any more */
        async run(done, maxDuration) {
            const end = now + maxDuration;
            while (timers.length && !done() && now < end) {
                const next = timers.reduce((a, b) => (b.time < a.time ? b : a));
                clearTimeout(next.id);
                now = Math.max(now, next.time);
                next.func();
                await new Promise((resolve) => setImmediate(resolve)); //let the promises finish
            }
        }
    };
}

/** load a global version (ergometer.js) like a script tag does */
function loadGlobal(fileName, clock = createClock()) {
    const silent = { log() {}, info() {}, trace() {}, error() {}, warn() {} };
    const context = vm.createContext({ console: silent, ...clock.globals });
    vm.runInContext(fs.readFileSync(fileName, "utf8"), context, { filename: fileName });
    return context;
}

/** the recording of the demo (a module: export const row100meter = [...]) */
function loadRecording() {
    const source = path.join(ROOT, "demos/recording/typescript/recordings/row100meter.ts");
    const script = ts.transpileModule(fs.readFileSync(source, "utf8"), { compilerOptions: { target: ts.ScriptTarget.ES2015, module: ts.ModuleKind.CommonJS } }).outputText;
    const context = vm.createContext({ exports: {} });
    vm.runInContext(script, context);
    return context.exports.row100meter;
}

function subscribeAll(monitor, onEvent) {
    const names = new Set();
    for (let proto = monitor; proto && proto !== Object.prototype; proto = Object.getPrototypeOf(proto))
        Object.getOwnPropertyNames(proto).filter((name) => /^[a-z].*Event$/.test(name)).forEach((name) => names.add(name));
    for (const name of [...names].sort()) monitor[name].sub(monitor, (...args) => onEvent(name, args));
}

/**
 * The recording of the demo is made in 2016. Now the csafe notification is enabled first and the other notifications
 * are enabled only once. Change the start of the recording to this order, otherwise the replay waits forever.
 */
function updateHandshake(recording) {
    const isEnable = (event) => event.eventType === "enableNotification";
    const isCsafe = (event) => event.data.characteristicUUID.startsWith("ce060022");
    const first = recording.findIndex(isEnable);
    const enable = recording.filter(isEnable);
    const rowing = enable.filter((event, i) => !isCsafe(event) && enable.findIndex((other) => other.data.characteristicUUID === event.data.characteristicUUID) === i);
    const ordered = [...enable.filter(isCsafe), ...rowing].map((event) => ({ ...event, timeStamp: recording[first].timeStamp }));
    const rest = recording.filter((event) => !isEnable(event));
    return [...rest.slice(0, first), ...ordered, ...rest.slice(first)];
}

/** the library does not catch every failed request itself */
function recordFailedRequests(monitor, events, clock) {
    const newCsafeBuffer = monitor.newCsafeBuffer;
    monitor.newCsafeBuffer = function () {
        const buffer = newCsafeBuffer.call(this), send = buffer.send;
        buffer.send = (...args) => {
            const result = send(...args);
            result.catch((e) => events.push(`${clock.time()} send failed ${e}`));
            return result;
        };
        return buffer;
    };
}

/** replay a recording of a workout, returns everything the monitor publishes */
async function replay(ergometer, clock, recording) {
    const events = [];
    const monitor = new ergometer.PerformanceMonitorBle();
    monitor.powerCurveSource = 0; //csafe, like 1.7.2 (1.7.2 ignores this property)
    monitor.logLevel = ergometer.LogLevel.trace;
    subscribeAll(monitor, (name, args) => events.push(`${clock.time()} ${name} ${JSON.stringify(args)}`));
    recordFailedRequests(monitor, events, clock);
    //the recording contains the answer of this request, the demo sends it when the connection is ready
    monitor.connectionStateChangedEvent.sub(monitor, (oldState, newState) => {
        if (newState === ergometer.MonitorConnectionState.readyForCommunication)
            monitor.newCsafeBuffer()
                .getStrokeState({ onDataReceived: (value) => events.push(`${clock.time()} getStrokeState ${value}`) })
                .getVersion({ onDataReceived: (value) => events.push(`${clock.time()} getVersion ${JSON.stringify(value)}`) })
                .setProgram({ value: 1 })
                .send().catch(() => {});
    });
    monitor.replay(updateHandshake(recording));
    monitor.startScan(() => true);
    await clock.run(() => !monitor.replaying, 10 * 60 * 1000);
    return events;
}

const hexToBuffer = (hex) => Uint8Array.from(Buffer.from(hex, "hex")).buffer;

/** a simulated bluetooth device, notify() sends data to the library */
function createDevice(name, recording, missingCharacteristics = []) {
    const receivers = new Map();
    const short = (uuid) => uuid.slice(4, 8);
    const values = new Map(recording.filter((event) => event.eventType === "readCharacteristic").map((event) => [short(event.data.characteristicUUID), event.data.data]));
    const written = [];
    return {
        written,
        notify(characteristic, hex) { if (receivers.has(characteristic)) receivers.get(characteristic)(hexToBuffer(hex)); },
        driver: {
            async startScan(found) { found({ address: "d2:c7:83:ad:5a:ae", name, rssi: -42 }); },
            stopScan() { return Promise.resolve(); },
            async connect(device, disconnected) {},
            disconnect() {},
            async writeCharacteristic(service, characteristic, data) { written.push(`${short(characteristic)} ${Buffer.from(data.buffer).toString("hex")}`); },
            async readCharacteristic(service, characteristic) { return hexToBuffer(values.get(short(characteristic)) || "00"); },
            async enableNotification(service, characteristic, receive) {
                if (missingCharacteristics.includes(short(characteristic))) throw "characteristic not found";
                receivers.set(short(characteristic), receive);
            },
            async disableNotification(service, characteristic) { receivers.delete(short(characteristic)); }
        }
    };
}

/** repeatable "random" packets */
function createPackets() {
    let seed = 12345;
    return (length) => Buffer.from(Array.from({ length }, () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) >> 16 & 0xff)).toString("hex");
}

/** connect to a simulated PM5 which sends the recorded workout and then generated packets of all types */
async function simulateMonitor(ergometer, clock, recording, multiplex) {
    const events = [], packet = createPackets();
    const device = createDevice("PM5 430070439", recording);
    const monitor = new ergometer.PerformanceMonitorBle();
    monitor.powerCurveSource = 0; //csafe, like 1.7.2 (1.7.2 ignores this property)
    monitor.multiplex = multiplex;
    monitor.driver = device.driver;
    recordFailedRequests(monitor, events, clock);
    subscribeAll(monitor, (name, args) => events.push(`${clock.time()} ${name} ${JSON.stringify(args)}`));
    monitor.startScan(() => true);
    const { setTimeout } = clock.globals;
    let last = 0;
    for (const event of recording) if (event.eventType === "notificationReceived") {
        const characteristic = event.data.characteristicUUID.slice(4, 8);
        last = event.timeStamp;
        //a multiplexed packet starts with the last byte of the characteristic
        setTimeout(() => multiplex && characteristic.startsWith("003") ? device.notify("0080", characteristic.slice(2) + event.data.data) : device.notify(characteristic, event.data.data), last);
    }
    for (let i = 0; i < 20; i++) for (let id = 0x31; id <= 0x3c; id++) {
        last += 10;
        setTimeout(() => multiplex ? device.notify("0080", id.toString(16) + packet(19)) : device.notify("00" + id.toString(16), packet(20)), last);
    }
    let ready = false;
    setTimeout(() => { ready = true; }, last + 100);
    await clock.run(() => ready, 10 * 60 * 1000);
    return [...events, ...device.written];
}

async function simulateHeartRate(ergometer, clock) {
    const events = [], packet = createPackets();
    const device = createDevice("Heart rate", []);
    const monitor = new ergometer.HeartRateMonitorBle();
    monitor._driver = device.driver;
    subscribeAll(monitor, (name, args) => events.push(`${clock.time()} ${name} ${JSON.stringify(args)}`));
    monitor.startScan(() => true);
    await new Promise((resolve) => setImmediate(resolve));
    await clock.run(() => false, 1000);
    //the first byte has the flags with the content of the packet
    for (let flags = 0; flags < 32; flags++) device.notify("2a37", flags.toString(16).padStart(2, "0") + packet(9));
    return events;
}

const PARAMS = {
    value: 5, durationType: 128, unit: 36, programmingMode: true, screenType: 1, enabled: true, intensity: 40,
    hwAddress: [1, 2, 3, 4], password: [241, 242, 243, 4, 5, 6, 7, 8], blockLength: 4,
    year: 2026, month: 12, day: 21, hour: 13, minute: 14, second: 15,
    deviceNumber: 1234, deviceType: 2, manufacturerId: 3, userId: 77, userNumber: 2,
    dobDay: 1, dobMonth: 2, dobYear: 1980, weight: 80, gender: 1,
    gameType: 1, splitDuration: 100, workoutDuration: 1000, targetAvgWatts: 200, targetCaloriesPerHour: 800, targetPaceTime: 12000, targetStrokeRate: 24
};
const SPECIAL_PARAMS = { setDisplayString: { value: "Hello" }, setDateTime: { value: new Date(2026, 11, 21, 13, 14, 15) } };

/** for every csafe command: the raw command, the bytes which are sent, and how a response is converted */
async function runCommands(ergometer, monitorClass) {
    const result = {};
    const response = new DataView(Uint8Array.from({ length: 512 }, (_, i) => (i * 37 + 65) & 0x7f).buffer);
    const names = Object.keys(new ergometer[monitorClass]().newCsafeBuffer()).filter((name) => !["rawCommands", "send", "addRawCommand"].includes(name)).sort();
    for (const name of names) {
        const monitor = new ergometer[monitorClass]();
        const sent = [], received = [];
        let rejected;
        monitor._connectionState = ergometer.MonitorConnectionState.readyForCommunication; //usb only sends when it is connected
        monitor.driver_write = (data) => {
            sent.push(Buffer.from(data.buffer, data.byteOffset, data.byteLength).toString("hex"));
            return Promise.resolve();
        };
        try {
            const buffer = monitor.newCsafeBuffer();
            buffer[name]({ ...PARAMS, ...SPECIAL_PARAMS[name], onDataReceived: (value) => received.push(value) });
            const raw = JSON.stringify(buffer.rawCommands);
            for (const command of buffer.rawCommands) if (command.onDataReceived) command.onDataReceived(response);
            monitor.sendCSafeBuffer(buffer).catch((e) => { rejected = String(e); });
            await new Promise((resolve) => setImmediate(resolve));
            result[name] = { raw, sent: sent.join(" "), received: JSON.stringify(received), rejected };
        }
        catch (e) {
            result[name] = { error: String(e) };
        }
    }
    return result;
}

/** run one of the scenarios above, the result can be compared between versions */
/**
 * Connect to a simulated PM5 (powerCurveSource: the default, or source when given), then send the
 * notifications of steps: { at: time in ms after connecting, notify: "003d" or another characteristic, hex }
 * or { at, source: 0 or 1 } to change powerCurveSource. Returns the curves and the csafe requests sent.
 */
async function simulateForceCurve(ergometer, clock, { steps, missing = [], multiplex = false, source }) {
    const events = [];
    const device = createDevice("PM5 430070439", [], missing);
    const monitor = new ergometer.PerformanceMonitorBle();
    monitor.multiplex = multiplex;
    monitor.driver = device.driver;
    if (source !== undefined) monitor.powerCurveSource = source; //otherwise the default
    monitor.powerCurveEvent.sub(monitor, (curve) => events.push({ at: clock.time() - start, curve, inUse: monitor.powerCurveSourceInUse }));
    let start, ready = false;
    const { setTimeout } = clock.globals;
    //the steps start when the connection is ready
    monitor.connectionStateChangedEvent.sub(monitor, (oldState, newState) => {
        if (newState !== ergometer.MonitorConnectionState.readyForCommunication) return;
        start = clock.time();
        for (const step of steps)
            setTimeout(() => step.source !== undefined ? monitor.powerCurveSource = step.source : device.notify(step.notify || "003d", step.hex), step.at);
        setTimeout(() => { ready = true; }, Math.max(0, ...steps.map((step) => step.at)) + 1000);
    });
    monitor.startScan(() => true);
    //the connection is made with promises: a timer every 100 ms lets them run, it stops after a minute when the connection is never ready
    const tick = (count) => setTimeout(() => { if (count > 600) ready = true; else if (start === undefined) tick(count + 1); }, 100);
    tick(0);
    await clock.run(() => ready, 10 * 60 * 1000);
    return { connected: start !== undefined, curves: events, sourceInUse: monitor.powerCurveSourceInUse, csafeRequests: device.written.filter((item) => item.startsWith("0021")).length };
}

/**
 * DriverBleCentral.enableNotification with a fake cordova-plugin-ble-central (the global ble).
 * plugin: "new" (1.5.0 and later, startNotification has an options parameter) or "old"
 * events: [{ at, type: "registered" | "data" | "error" }], what the plugin calls back
 * Returns when the promise is resolved or rejected, and what receive got.
 */
async function bleCentralNotification(ergometer, clock, { plugin, events }, setGlobal) {
    const { setTimeout } = clock.globals;
    const start = clock.time(), result = { received: [] };
    const startNotification = (deviceId, service, characteristic, success, failure, options) => {
        for (const event of events) setTimeout(() => {
            if (event.type === "error") failure("Characteristic " + characteristic + " not found.");
            else if (event.type === "registered") { if (options && options.emitOnRegistered) success("registered"); }
            else success(Uint8Array.from([1, 2]).buffer);
        }, event.at);
    };
    setGlobal("ble", {
        startNotification: plugin === "new" ? startNotification : function (deviceId, service, characteristic, success, failure) { startNotification(deviceId, service, characteristic, success, failure); }
    });
    const driver = new ergometer.bleCentral.DriverBleCentral([]);
    driver._device = { id: "d2:c7:83:ad:5a:ae" };
    driver.enableNotification("ce060030", "ce06003d", (data) => result.received.push(Array.from(new Uint8Array(data))))
        .then(() => { result.resolved = clock.time() - start; }, (error) => { result.rejected = clock.time() - start; result.error = String(error); });
    let ready = false;
    setTimeout(() => { ready = true; }, Math.max(3000, ...events.map((event) => event.at)) + 500);
    await new Promise((resolve) => setImmediate(resolve)); //a promise which is resolved directly, at time 0
    await clock.run(() => ready, 60 * 1000);
    return result;
}

function runScenario(ergometer, clock, name, argument, setGlobal = (key, value) => { globalThis[key] = value; }) {
    const recording = JSON.parse(JSON.stringify(loadRecording()));
    switch (name) {
        case "replay": return replay(ergometer, clock, recording);
        case "monitor": return simulateMonitor(ergometer, clock, recording, argument);
        case "heartRate": return simulateHeartRate(ergometer, clock);
        case "commands": return runCommands(ergometer, argument);
        case "forceCurve": return simulateForceCurve(ergometer, clock, argument);
        case "bleCentralNotification": return bleCentralNotification(ergometer, clock, argument, setGlobal);
        default: throw new Error("unknown scenario " + name);
    }
}

module.exports = {
    API, createClock, loadGlobal, runScenario,
    OLD: path.join(__dirname, "baseline", "ergometer.js"),
    NEW: path.join(API, "lib", "ergometer.js"),
    MIN: path.join(API, "lib", "ergometer.min.js")
};
