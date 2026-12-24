import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetHeartbeatData extends ICommandParamsBase {
    blockLength?: number;  //number of bytes to read, max and default 32 (16 values)
    onDataReceived: (value: number[]) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The heart beat samples recorded since the last read, as 16 bit values.
         *
         * Command: CSAFE_PM_GET_HEARTBEATDATA (0x6C), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Sends: byte 0, block length in bytes (max 32, so 16 samples; default 32).
         * Response: always 33 bytes. Byte 0 is the number of valid data bytes, followed by
         * the samples, least significant byte first. The spec gives no unit for the samples.
         */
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
