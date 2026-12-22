"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietarySetConfig)("setConfigureWorkout", 20 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_CONFIGURE_WORKOUT */, (params) => { return [params.programmingMode ? 1 : 0]; });
