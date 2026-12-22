import * as defs from "../../typedefinitions.js";
import { commandManager, type IBuffer, type ICommandParamsBase, type SlaveState } from "../../command_core.js";
import type { PerformanceMonitorBase } from "../../../performancemonitorBase.js";

export interface ICommandGetStatus  extends ICommandParamsBase {
    onDataReceived : (state : SlaveState)=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the public csafe state of the monitor (ready, idle, in use, finished ...) */
        getStatus(params : ICommandGetStatus) : IBuffer;
    }
}

//the PM does not echo the get status command, it only returns the status byte of the frame
commandManager.register( (buffer : IBuffer,monitor : PerformanceMonitorBase) =>{
    buffer.getStatus= function (params : ICommandGetStatus) : IBuffer {
        buffer.addRawCommand({
            waitForResponse:true,
            command : defs.SHORT_CTRL_CMDS.GETSTATUS_CMD,
            onDataReceived : (data : DataView)=>{
                if (params.onDataReceived) params.onDataReceived(data.byteLength>0?data.getUint8(0) & defs.SLAVESTATE_MSK:0) },
            onFrameStatus : (statusByte : number)=>{
                if (params.onDataReceived) params.onDataReceived(statusByte & defs.SLAVESTATE_MSK) },
            onError:params.onError
        });
        return buffer;
    }
});
