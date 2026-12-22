"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetData)("getProjectedWorkDistance", 165 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_PROJECTED_WORKDISTANCE */, (data) => { return data.getUint32(0, false); });
