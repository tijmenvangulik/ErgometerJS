"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardShortGet)("getUserId", 146 /* defs.SHORT_STATUS_CMDS.GETID_CMD */, (data) => { return (0, command_core_js_1.readAscii)(data, 0, data.byteLength); });
