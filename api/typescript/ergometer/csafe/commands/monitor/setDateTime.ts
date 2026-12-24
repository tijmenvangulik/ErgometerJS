import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetConfig, uint16ToBytesMSB, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandSetDateTimeParams extends ICommandParamsBase {
    value: Date;  //local time
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the clock of the PM to a local time Date.
         *
         * Command: CSAFE_PM_SET_DATETIME (0x22), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 hours (1-12), byte 1 minutes (0-59), byte 2 meridiem (0 AM, 1 PM),
         * byte 3 month (1-12), byte 4 day (1-31), bytes 5-6 year (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setDateTime(params: ICommandSetDateTimeParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetDateTimeParams>("setDateTime",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_DATETIME,
    (params) => {
        var d = params.value;
        var hours = d.getHours() % 12;
        if (hours === 0) hours = 12; //the pm uses a 12 hour clock 1-12
        return [hours, d.getMinutes(), d.getHours() >= 12 ? 1 : 0, d.getMonth() + 1, d.getDate()]
            .concat(uint16ToBytesMSB(d.getFullYear()));
    });
