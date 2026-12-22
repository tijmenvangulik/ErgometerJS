"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetConfig)("getUserIdNumber", 84 /* defs.PM_LONG_PULL_CFG_CMDS.PM_GET_USER_ID */, (data) => { return { userNumber: data.getUint8(0), userId: data.getUint32(1, false) }; }, (params) => { return [params.userNumber]; });
