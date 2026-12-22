"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietarySetData)("setLedBacklight", 59 /* defs.PM_LONG_PUSH_DATA_CMDS.PM_SET_LEDBACKLIGHT */, (params) => {
    var intensity = Number(params.intensity);
    if (!isFinite(intensity))
        intensity = params.enabled ? 100 : 0;
    return [params.enabled ? 1 : 0, Math.max(0, Math.min(100, Math.round(intensity)))];
});
