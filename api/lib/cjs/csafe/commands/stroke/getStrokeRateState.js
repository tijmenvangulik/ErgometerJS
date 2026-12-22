"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetData)("getStrokeRateState", 192 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKERATESTATE */, (data) => { return data.getUint8(0); });
