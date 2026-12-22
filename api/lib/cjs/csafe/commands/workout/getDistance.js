"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardShortGet)("getDistance", 161 /* defs.SHORT_DATA_CMDS.GETHORIZONTAL_CMD */, (data) => { return { value: data.getUint16(0, true), unit: data.getUint8(2) }; });
