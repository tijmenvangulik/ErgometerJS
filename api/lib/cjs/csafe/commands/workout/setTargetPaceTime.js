"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils = require("../../../utils.js");
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietarySetConfig)("setTargetPaceTime", 6 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_TARGETPACETIME */, (params) => { return [utils.getByte(params.value, 3), utils.getByte(params.value, 2), utils.getByte(params.value, 1), utils.getByte(params.value, 0)]; });
//
