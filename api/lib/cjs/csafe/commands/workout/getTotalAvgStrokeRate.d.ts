import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetTotalAvgStrokeRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Average stroke rate of the workout, in strokes per minute.
         *
         * Command: CSAFE_PM_GET_TOTAL_AVG_STROKERATE (0xB5), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0, total average strokes/min.
         */
        getTotalAvgStrokeRate(params: ICommandGetTotalAvgStrokeRate): IBuffer;
    }
}
