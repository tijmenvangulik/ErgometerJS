"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
command_core_js_1.commandManager.register((buffer, monitor) => {
    buffer.getVersion = function (params) {
        buffer.addRawCommand({
            waitForResponse: true,
            command: 145 /* defs.SHORT_STATUS_CMDS.GETVERSION_CMD */,
            onDataReceived: (data) => {
                if (params.onDataReceived)
                    params.onDataReceived({
                        ManufacturerId: data.getUint8(0),
                        CID: data.getUint8(1),
                        Model: data.getUint8(2),
                        HardwareVersion: data.getUint16(3, true),
                        FirmwareVersion: data.getUint16(5, true)
                    });
            },
            onError: params.onError
        });
        return buffer;
    };
});
