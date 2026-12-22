import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetDateTime extends ICommandParamsBase {
    onDataReceived: (value: Date) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the date and time of the clock of the monitor (local time) */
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
