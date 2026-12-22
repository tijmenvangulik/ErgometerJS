"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardSet)("setWork", 32 /* defs.LONG_DATA_CMDS.SETTWORK_CMD */, (params) => { return [params.hour, params.minute, params.second]; });
