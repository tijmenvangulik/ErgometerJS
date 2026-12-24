import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetLastRestDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Distance of the last rest interval.
         *
         * Command: CSAFE_PM_GET_LAST_RESTDISTANCE (0xBD), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, last rest interval distance (most significant byte first).
         * The spec gives no unit; on a PM5 it is meters.
         */
        getLastRestDistance(params: ICommandGetLastRestDistance): IBuffer;
    }
}
