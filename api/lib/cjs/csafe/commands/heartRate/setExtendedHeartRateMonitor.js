"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietarySetData)("setExtendedHeartRateMonitor", 58 /* defs.PM_LONG_PUSH_DATA_CMDS.PM_SET_EXTENDED_HRM */, (params) => { return [params.manufacturerId, params.deviceType].concat((0, command_core_js_1.uint32ToBytesMSB)(params.deviceNumber)); });
