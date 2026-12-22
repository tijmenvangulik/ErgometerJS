"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils = require("../../../utils.js");
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardShortGet)("getErrorCode", 156 /* defs.SHORT_STATUS_CMDS.GETERRORCODE_CMD */, (data) => { return utils.getUint24(data, 0); });
