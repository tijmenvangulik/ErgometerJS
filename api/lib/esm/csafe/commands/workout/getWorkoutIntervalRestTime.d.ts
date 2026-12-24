import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetWorkoutIntervalRestTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The rest time of the interval.
         *
         * Command: CSAFE_PM_GET_RESTTIME (0xCF), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: bytes 0-1, rest time (least significant byte first). The spec gives no unit.
         */
        getWorkoutIntervalRestTime(params: ICommandGetWorkoutIntervalRestTime): IBuffer;
    }
}
