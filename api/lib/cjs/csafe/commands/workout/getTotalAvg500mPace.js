"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetData)("getTotalAvg500mPace", 175 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_AVG_500MPACE */, (data) => { return data.getUint32(0, false); });
