"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetData)("getUIEvents", 109 /* defs.PM_LONG_PULL_DATA_CMDS.PM_GET_UI_EVENTS */, (data) => { return data.getUint16(0, false); }, (params) => { return [0]; });
