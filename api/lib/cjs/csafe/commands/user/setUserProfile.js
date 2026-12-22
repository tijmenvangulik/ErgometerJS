"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietarySetConfig)("setUserProfile", 42 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_USER_PROFILE */, (params) => {
    return [params.userNumber]
        .concat((0, command_core_js_1.uint16ToBytesMSB)(params.weight))
        .concat([params.dobDay, params.dobMonth])
        .concat((0, command_core_js_1.uint16ToBytesMSB)(params.dobYear))
        .concat([params.gender]);
});
