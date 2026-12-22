"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetConfig)("getWorkOther", 233 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_WORKOTHER */, (data) => { return data.getUint32(0, false); });
