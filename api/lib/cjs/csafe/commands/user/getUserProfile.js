"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetConfig)("getUserProfile", 85 /* defs.PM_LONG_PULL_CFG_CMDS.PM_GET_USER_PROFILE */, (data) => {
    return {
        userNumber: data.getUint8(0),
        weight: data.getUint16(1, false),
        dobDay: data.getUint8(3),
        dobMonth: data.getUint8(4),
        dobYear: data.getUint16(5, false),
        gender: data.getUint8(7)
    };
}, (params) => { return [params.userNumber]; });
