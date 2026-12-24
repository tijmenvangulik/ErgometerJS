import * as defs from "../../typedefinitions.js";
import { commandManager, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { PerformanceMonitorBase } from "../../../performancemonitorBase.js";

export interface IVersion {
    ManufacturerId : number;
    CID : number;
    Model  : number;
    HardwareVersion : number;
    FirmwareVersion : number;
}
export interface ICommandGetVersion  extends ICommandParamsBase {
    onDataReceived : (version :IVersion )=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The CSAFE version information of the PM.
         *
         * Command: CSAFE_GETVERSION_CMD (0x91), public CSAFE short command.
         * Response: byte 0 manufacturer id (22 for Concept2), byte 1 class id (2), byte 2 model
         * (3 PM3, 4 PM4, 5 PM5), bytes 3-4 hardware version, bytes 5-6 software (firmware) version,
         * both least significant byte first.
         */
        getVersion(params : ICommandGetVersion) : IBuffer;

    }
}

commandManager.register( (buffer : IBuffer,monitor : PerformanceMonitorBase) =>{
    buffer.getVersion= function (params : ICommandGetVersion) : IBuffer {
        buffer.addRawCommand({
            waitForResponse:true,
            command : defs.SHORT_STATUS_CMDS.GETVERSION_CMD,
            onDataReceived : (data : DataView)=>{
                if (params.onDataReceived) params.onDataReceived ({
                    ManufacturerId: data.getUint8(0),
                    CID : data.getUint8(1),
                    Model: data.getUint8(2),
                    HardwareVersion: data.getUint16(3,true),
                    FirmwareVersion: data.getUint16(5,true)
                })

            },
            onError:params.onError
        });
        return buffer;
    }
})
