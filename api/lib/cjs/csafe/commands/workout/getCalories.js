"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardShortGet)("getCalories", 163 /* defs.SHORT_DATA_CMDS.GETCALORIES_CMD */, (data) => {
    var value = data.getUint16(0, true);
    return value;
});
