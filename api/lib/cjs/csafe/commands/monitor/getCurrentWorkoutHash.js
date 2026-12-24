"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetData)("getCurrentWorkoutHash", 114 /* defs.PM_LONG_PULL_DATA_CMDS.PM_GET_CURRENT_WORKOUT_HASH */, (data) => {
    var hash = "";
    for (var i = 0; i < 8 && i < data.byteLength; i++)
        hash += ("0" + data.getUint8(i).toString(16).toUpperCase()).slice(-2);
    return hash;
}, (params) => { return [0]; });
