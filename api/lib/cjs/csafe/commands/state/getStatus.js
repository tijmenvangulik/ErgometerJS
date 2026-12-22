"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const defs = require("../../typedefinitions.js");
const command_core_js_1 = require("../../command_core.js");
//the PM does not echo the get status command, it only returns the status byte of the frame
command_core_js_1.commandManager.register((buffer, monitor) => {
    buffer.getStatus = function (params) {
        buffer.addRawCommand({
            waitForResponse: true,
            command: 128 /* defs.SHORT_CTRL_CMDS.GETSTATUS_CMD */,
            onDataReceived: (data) => {
                if (params.onDataReceived)
                    params.onDataReceived(data.byteLength > 0 ? data.getUint8(0) & defs.SLAVESTATE_MSK : 0);
            },
            onFrameStatus: (statusByte) => {
                if (params.onDataReceived)
                    params.onDataReceived(statusByte & defs.SLAVESTATE_MSK);
            },
            onError: params.onError
        });
        return buffer;
    };
});
