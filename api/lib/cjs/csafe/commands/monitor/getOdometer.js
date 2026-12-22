"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardShortGet)("getOdometer", 155 /* defs.SHORT_STATUS_CMDS.GETODOMETER_CMD */, (data) => { return { value: data.getUint32(0, true), unit: data.getUint8(4) }; });
