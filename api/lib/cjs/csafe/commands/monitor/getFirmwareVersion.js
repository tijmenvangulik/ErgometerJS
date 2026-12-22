"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetConfig)("getFirmwareVersion", 128 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_FW_VERSION */, (data) => { return (0, command_core_js_1.readAscii)(data, 0, 16); });
