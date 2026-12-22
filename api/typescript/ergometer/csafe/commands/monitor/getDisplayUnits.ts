import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetDisplayUnits extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the display units (time/meters, pace, watts, caloric burn rate, calories) */
        getDisplayUnits(params: ICommandGetDisplayUnits): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetDisplayUnits, number>("getDisplayUnits",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_DISPLAYUNITS,
    (data) => { return data.getUint8(0); });
