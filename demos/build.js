/**
 * Builds the demos which import the library source (api/typescript/ergometer) directly, so you can change and debug
 * the library in a demo. esbuild bundles the demo and the library into one script with a source map to the real source files.
 *
 * usage: node demos/build.js [demo ...] [--watch]
 *    without a demo name all these demos are built
 *    --watch builds again after every change (in about 0.1 second), type errors are not checked then: your editor shows them
 */
const esbuild = require("esbuild");
const path = require("path");
const { execFileSync } = require("child_process");

const DEMOS = {
    recording: { entry: "typescript/app.ts", out: "app.js" },
    web_usb_debug: { entry: "typescript/app.ts", out: "app.js" },
    webbluetooth: { entry: "typescript/app.ts", out: "app.js" },
    usb_electron_debug: { entry: "typescript/app.ts", out: "app.js" },
    ble_cordova_debug: { entry: "typescript/app.ts", out: "www/js/app.js" },
    usb_cordova_debug: { entry: "src/index.ts", out: "www/js/index.js" }
};

const watch = process.argv.includes("--watch");
const names = process.argv.slice(2).filter((arg) => arg !== "--watch");
for (const name of names) {
    if (!DEMOS[name]) {
        console.error(`unknown demo ${name}, choose from: ${Object.keys(DEMOS).join(", ")}`);
        process.exit(1);
    }
}

function options(name) {
    const dir = path.join(__dirname, name);
    return {
        entryPoints: [path.join(dir, DEMOS[name].entry)],
        outfile: path.join(dir, DEMOS[name].out),
        bundle: true,
        format: "iife",
        target: "es2015",
        sourcemap: true,
        keepNames: true,
        //keep everything: the sideEffects of package.json are for the built library (api/lib), in the source they would leave out the csafe commands
        ignoreAnnotations: true,
        charset: "utf8",
        logLevel: "warning",
        tsconfig: path.join(dir, "tsconfig.json"),
        plugins: [{
            name: "report",
            setup(build) {
                build.onEnd((result) => {
                    if (!result.errors.length) console.log(`${new Date().toLocaleTimeString()} ${name} built`);
                });
            }
        }]
    };
}

async function main() {
    const selected = names.length ? names : Object.keys(DEMOS);
    if (watch) {
        for (const name of selected) await (await esbuild.context(options(name))).watch();
        console.log("watching, stop with ctrl+c");
        return;
    }
    for (const name of selected) {
        //esbuild does not check types, tsc does (tsconfig has noEmit)
        execFileSync(process.execPath, [require.resolve("typescript/bin/tsc"), "-p", path.join(__dirname, name)], { stdio: "inherit" });
        await esbuild.build(options(name));
    }
}

main().catch((e) => {
    if (!e.errors) console.error(e.message); //esbuild and tsc have already shown their errors
    process.exitCode = 1;
});
