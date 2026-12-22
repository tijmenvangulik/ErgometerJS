import { commandManager } from "../../command_core.js";
commandManager.register((buffer, monitor) => {
    buffer.getWorkDistance = function (params) {
        buffer.addRawCommand({
            waitForResponse: true,
            command: 26 /* defs.LONG_CFG_CMDS.SETUSERCFG1_CMD */,
            detailCommand: 163 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_WORKDISTANCE */,
            onDataReceived: (data) => {
                if (params.onDataReceived) {
                    var distance = (data.getUint8(0) +
                        (data.getUint8(1) << 8) +
                        (data.getUint8(2) << 16) +
                        (data.getUint8(3) << 24)) / 10;
                    var fraction = (data.getUint8(4) / 10.0);
                    var workDistance = distance + fraction;
                    params.onDataReceived(workDistance);
                }
            },
            onError: params.onError
        });
        return buffer;
    };
});
//# sourceMappingURL=getWorkDistance.js.map