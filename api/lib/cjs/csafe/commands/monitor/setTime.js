"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardSet)("setTime", 17 /* defs.LONG_CFG_CMDS.SETTIME_CMD */, (params) => { return [params.hour, params.minute, params.second]; });
