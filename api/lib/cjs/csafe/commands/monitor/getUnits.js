"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardShortGet)("getUnits", 147 /* defs.SHORT_STATUS_CMDS.GETUNITS_CMD */, (data) => { return data.getUint8(0); });
