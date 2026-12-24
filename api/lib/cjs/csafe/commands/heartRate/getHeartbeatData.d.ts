import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetHeartbeatData extends ICommandParamsBase {
    blockLength?: number;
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
