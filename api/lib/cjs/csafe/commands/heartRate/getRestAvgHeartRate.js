"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetData)("getRestAvgHeartRate", 184 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_REST_AVG_HEARTRATE */, (data) => { return data.getUint8(0); });
