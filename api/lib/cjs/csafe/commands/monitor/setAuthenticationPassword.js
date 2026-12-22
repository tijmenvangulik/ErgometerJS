"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietarySetConfigResponse)("setAuthenticationPassword", 26 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_AUTHENPASSWORD */, (params) => { return params.hwAddress.slice(0, 4).concat(params.password.slice(0, 8)); }, (data) => { return data.getUint8(0); });
