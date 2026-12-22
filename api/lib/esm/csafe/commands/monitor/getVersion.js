import { commandManager } from "../../command_core.js";
commandManager.register((buffer, monitor) => {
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
//# sourceMappingURL=getVersion.js.map