"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetConfig)("getRowingState", 147 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_ROWINGSTATE */, (data) => { return data.getUint8(0); });
