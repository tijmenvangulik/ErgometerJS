import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetConfig, uint16ToBytesMSB, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandSetDateTimeParams extends ICommandParamsBase {
    value: Date;  //local time
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** set the clock of the monitor */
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
