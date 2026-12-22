"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetData)("getHeartbeatData", 108 /* defs.PM_LONG_PULL_DATA_CMDS.PM_GET_HEARTBEATDATA */, (data) => {
    //byte 0 is the number of valid bytes, followed by the samples, least significant byte first
    var bytesRead = Math.min(data.getUint8(0), data.byteLength - 1);
    var result = [];
    for (var i = 1; i + 1 <= bytesRead; i += 2)
        result.push(data.getUint16(i, true));
    return result;
}, (params) => { return [Math.min(params.blockLength || 32, 32)]; });
