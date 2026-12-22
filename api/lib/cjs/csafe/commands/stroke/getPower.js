"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardShortGet)("getPower", 180 /* defs.SHORT_DATA_CMDS.GETPOWER_CMD */, (data) => { return data.getUint16(0, true); });
