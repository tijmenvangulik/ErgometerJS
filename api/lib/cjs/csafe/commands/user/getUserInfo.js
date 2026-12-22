"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardShortGet)("getUserInfo", 171 /* defs.SHORT_DATA_CMDS.GETUSERINFO_CMD */, (data) => {
    return {
        weight: data.getUint16(0, true),
        weightUnit: data.getUint8(2),
        age: data.getUint8(3),
        gender: data.getUint8(4)
    };
});
