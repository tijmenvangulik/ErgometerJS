"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietarySetConfig)("setUserIdNumber", 41 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_USER_ID */, (params) => { return [params.userNumber].concat((0, command_core_js_1.uint32ToBytesMSB)(params.userId)); });
