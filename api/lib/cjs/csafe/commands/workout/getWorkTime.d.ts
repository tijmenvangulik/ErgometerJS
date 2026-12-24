import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandWorkTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The work time of the workout, passed on in milliseconds.
         *
         * Command: CSAFE_PM_GET_WORKTIME (0xA0), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: bytes 0-3 work time (least significant byte first), byte 4 fractional work time.
         * The spec gives no units; this command reads both as 0.01 seconds.
         */
        getWorkTime(params: ICommandWorkTime): IBuffer;
    }
}
