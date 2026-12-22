"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardShortGet)("getCadence", 167 /* defs.SHORT_DATA_CMDS.GETCADENCE_CMD */, (data) => { return data.getUint16(0, true); });
