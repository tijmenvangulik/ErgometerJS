"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
command_core_js_1.commandManager.register((buffer, monitor) => {
    buffer.getStrokeState = function (params) {
        buffer.addRawCommand({
            waitForResponse: true,
            command: 26 /* defs.LONG_CFG_CMDS.SETUSERCFG1_CMD */,
            detailCommand: 191 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKESTATE */,
            onDataReceived: (data) => {
                if (params.onDataReceived)
                    params.onDataReceived(data.getUint8(0));
            },
            onError: params.onError
        });
        return buffer;
    };
});
