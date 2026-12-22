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
