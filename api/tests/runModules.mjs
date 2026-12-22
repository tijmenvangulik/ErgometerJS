//runs the module version in its own process, because the clock must be replaced before the library is loaded
//usage: node runModules.mjs <file of the library> replay|commands|monitor|heartRate [argument as json]
import { pathToFileURL } from "node:url";
import harness from "./harness.js";

const clock = harness.createClock();
const write = process.stdout.write.bind(process.stdout);
for (const name of Object.keys(clock.globals)) Object.defineProperty(globalThis, name, { value: clock.globals[name], configurable: true, writable: true });
for (const name of ["log", "info", "trace", "error", "warn"]) console[name] = () => {};

const library = await import(pathToFileURL(process.argv[2]));
write(JSON.stringify(await harness.runScenario(library, clock, process.argv[3], JSON.parse(process.argv[4] || "null"))));
