import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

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

registerStandardProprietaryGetConfig<ICommandGetDateTime, Date>("getDateTime",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_DATETIME,
    (data) => {
        //the pm uses a 12 hour clock: hours 1-12 and a meridiem byte (0 AM, 1 PM)
        var hours = data.getUint8(0) % 12 + (data.getUint8(2) ? 12 : 0);
        return new Date(data.getUint16(5, false), data.getUint8(3) - 1, data.getUint8(4), hours, data.getUint8(1));
    });
