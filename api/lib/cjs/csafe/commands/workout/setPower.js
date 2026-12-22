"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils = require("../../../utils.js");
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardSet)("setPower", 52 /* defs.LONG_DATA_CMDS.SETPOWER_CMD */, (params) => { return [utils.getByte(params.value, 0), utils.getByte(params.value, 1), params.unit]; });
