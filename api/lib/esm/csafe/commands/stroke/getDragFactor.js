import { commandManager } from "../../command_core.js";
commandManager.register((buffer, monitor) => {
    buffer.getDragFactor = function (params) {
        buffer.addRawCommand({
            waitForResponse: true,
            command: 26 /* defs.LONG_CFG_CMDS.SETUSERCFG1_CMD */,
            detailCommand: 193 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_DRAGFACTOR */,
            onDataReceived: (data) => {
                if (params.onDataReceived)
                    params.onDataReceived(data.getUint8(0));
            },
            onError: params.onError
        });
        return buffer;
    };
});
//# sourceMappingURL=getDragFactor.js.map