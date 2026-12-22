"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardGetConfig)("getWorkoutState", 141 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_WORKOUTSTATE */, data => data.getUint8(0));
