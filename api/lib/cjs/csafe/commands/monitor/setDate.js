"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils = require("../../../utils.js");
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardSet)("setDate", 18 /* defs.LONG_CFG_CMDS.SETDATE_CMD */, (params) => { return [utils.getByte(params.year, 0), params.month, params.day]; });
