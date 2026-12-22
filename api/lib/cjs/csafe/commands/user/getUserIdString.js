"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetConfig)("getUserIdString", 82 /* defs.PM_LONG_PULL_CFG_CMDS.PM_GET_USERIDSTRING */, (data) => { return (0, command_core_js_1.readAscii)(data, 0, 10); }, (params) => { return [params.userNumber]; });
