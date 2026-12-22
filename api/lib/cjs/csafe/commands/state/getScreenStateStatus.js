"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetConfig)("getScreenStateStatus", 134 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_SCREENSTATESTATUS */, (data) => { return { screenType: data.getUint8(0), screenValue: data.getUint8(1), status: data.getUint8(2) }; });
