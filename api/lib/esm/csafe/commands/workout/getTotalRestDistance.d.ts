import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetTotalRestDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Total rest distance of the workout.
         *
         * Command: CSAFE_PM_GET_TOTAL_RESTDISTANCE (0xA7), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, total rest distance (most significant byte first).
         * The spec gives no unit; on a PM5 it is meters.
         */
        getTotalRestDistance(params: ICommandGetTotalRestDistance): IBuffer;
    }
}
