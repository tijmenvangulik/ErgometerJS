import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetHeartbeatData extends ICommandParamsBase {
    blockLength?: number;  //number of bytes to read, max and default 32 (16 values)
    onDataReceived: (value: number[]) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the heart beat samples recorded since the last read (16 bit values) */
        getHeartbeatData(params: ICommandGetHeartbeatData): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetHeartbeatData, number[]>("getHeartbeatData",
    defs.PM_LONG_PULL_DATA_CMDS.PM_GET_HEARTBEATDATA,
    (data) => {
        //byte 0 is the number of valid bytes, followed by the samples, least significant byte first
        var bytesRead = Math.min(data.getUint8(0), data.byteLength - 1);
        var result: number[] = [];
        for (var i = 1; i + 1 <= bytesRead; i += 2)
            result.push(data.getUint16(i, true));
        return result;
    },
    (params) => { return [Math.min(params.blockLength || 32, 32)]; });
