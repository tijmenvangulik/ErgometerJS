"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardShortGet)("getProgram", 164 /* defs.SHORT_DATA_CMDS.GETPROGRAM_CMD */, (data) => { return data.getUint8(0); });
