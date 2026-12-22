"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils = require("../../../utils.js");
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietarySetConfig)("setWorkoutDuration", 3 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_WORKOUTDURATION */, (params) => { return [params.durationType, utils.getByte(params.value, 3), utils.getByte(params.value, 2), utils.getByte(params.value, 1), utils.getByte(params.value, 0)]; });
