"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietarySetData)("setDisplayString", 53 /* defs.PM_LONG_PUSH_DATA_CMDS.PM_SET_DISPLAYSTRING */, (params) => {
    //a set command always needs data, an empty text would give a frame without a length byte
    var text = (params.value || " ").substr(0, 32);
    return (0, command_core_js_1.asciiToBytes)(text, text.length);
});
