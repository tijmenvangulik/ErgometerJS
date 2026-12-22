"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardGetConfig)("getWorkoutIntervalRestTime", 207 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_RESTTIME */, data => data.getUint16(0, true));
