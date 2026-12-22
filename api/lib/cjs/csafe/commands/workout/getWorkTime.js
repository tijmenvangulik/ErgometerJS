"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
command_core_js_1.commandManager.register((buffer, monitor) => {
    buffer.getWorkTime = function (params) {
        buffer.addRawCommand({
            waitForResponse: true,
            command: 26 /* defs.LONG_CFG_CMDS.SETUSERCFG1_CMD */,
            detailCommand: 160 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_WORKTIME */,
            onDataReceived: (data) => {
                if (params.onDataReceived) {
                    var timeInSeconds = ((data.getUint8(0) +
                        (data.getUint8(1) << 8) +
                        (data.getUint8(2) << 16) +
                        (data.getUint8(3) << 24))) / 100;
                    var fraction = data.getUint8(4) / 100;
                    var workTimeMs = (timeInSeconds + fraction) * 1000;
                    params.onDataReceived(workTimeMs);
                }
            },
            onError: params.onError
        });
        return buffer;
    };
});
