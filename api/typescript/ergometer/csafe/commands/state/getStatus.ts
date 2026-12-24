import * as defs from "../../typedefinitions.js";
import { commandManager, type IBuffer, type ICommandParamsBase, type SlaveState } from "../../command_core.js";
import type { PerformanceMonitorBase } from "../../../performancemonitorBase.js";

export interface ICommandGetStatus  extends ICommandParamsBase {
    onDataReceived : (state : SlaveState)=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The public CSAFE state of the PM (ready, idle, in use, finished ...).
         *
         * Command: CSAFE_GETSTATUS_CMD (0x80), public CSAFE short command.
         * Response: the status byte; the state is in the lowest 4 bits (mask 0x0F): 0 error, 1 ready,
         * 2 idle, 3 have id, 5 in use, 6 pause, 7 finished, 8 manual, 9 offline.
         */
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
