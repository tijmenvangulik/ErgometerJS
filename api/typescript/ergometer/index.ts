/**
 * Entry point of the library.
 *
 * Every "export * as name" is a namespace of the global version (ergometer.js): ergometer.csafe, ergometer.ble ...
 * When you add a namespace, also add it to NAMESPACES in api/scripts/buildGlobalTypes.js
 */
export * from "./typedefinitions.js";
export * from "./monitorBase.js";
export * from "./performancemonitorBase.js";
export * from "./performancemonitorUsb.js";
export * from "./performancemonitorBle.js";
export * from "./heartratemonitorBle.js";

export * as utils from "./utils.js";
export * as pubSub from "./pubsub.js";
export * as csafe from "./csafe/index.js";
export * as ble from "./ble/index.js";
export * as usb from "./usb/index.js";
export * as bleCentral from "./ble/DriverBleCentral.js";
