"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetData)("getTotalAvgPower", 176 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_AVG_POWER */, (data) => { return data.getUint32(0, false); });
