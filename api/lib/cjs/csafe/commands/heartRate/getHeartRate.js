"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardShortGet)("getHeartRate", 176 /* defs.SHORT_DATA_CMDS.GETHRCUR_CMD */, (data) => {
    var value = data.getUint8(0);
    return value;
});
