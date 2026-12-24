import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetDateTime extends ICommandParamsBase {
    onDataReceived: (value: Date) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The date and time of the clock of the PM, returned as a local time Date.
         *
         * Command: CSAFE_PM_GET_DATETIME (0x85), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0 hours (1-12), byte 1 minutes (0-59), byte 2 meridiem (0 AM, 1 PM),
         * byte 3 month (1-12), byte 4 day (1-31), bytes 5-6 year (most significant byte first).
         */
        getDateTime(params: ICommandGetDateTime): IBuffer;
    }
}
