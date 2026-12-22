import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandSetScreenErrorModeParams extends ICommandParamsBase {
    enabled: boolean;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** enable or disable the display of error screens on the monitor */
        setScreenErrorMode(params: ICommandSetScreenErrorModeParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetScreenErrorModeParams>("setScreenErrorMode",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_SCREENERRORMODE,
    (params) => { return [params.enabled ? 1 : 0]; });
