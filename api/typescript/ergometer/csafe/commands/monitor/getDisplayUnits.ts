import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetDisplayUnits extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The display units of the PM.
         *
         * Command: CSAFE_PM_GET_DISPLAYUNITS (0x8B), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0: 0 time/meters, 1 pace, 2 watts, 3 caloric burn rate, 4 calories.
         */
        getDisplayUnits(params: ICommandGetDisplayUnits): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetDisplayUnits, number>("getDisplayUnits",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_DISPLAYUNITS,
    (data) => { return data.getUint8(0); });
