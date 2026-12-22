"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetData)("getSplitAvgCaloricBurnRate", 173 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLIT_AVG_CALORICBURNRATE */, (data) => { return data.getUint32(0, false); });
