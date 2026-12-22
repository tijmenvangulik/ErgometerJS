import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetWorkOther extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the work other value (calories or watt minutes for those workout types) */
        getWorkOther(params: ICommandGetWorkOther): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetWorkOther, number>("getWorkOther",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_WORKOTHER,
    (data) => { return data.getUint32(0, false); });
