import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandsetConfigureWorkoutParams extends ICommandParamsBase {
    programmingMode: boolean;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setConfigureWorkout(params: ICommandsetConfigureWorkoutParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandsetConfigureWorkoutParams>("setConfigureWorkout",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_CONFIGURE_WORKOUT ,
    (params) => { return [ params.programmingMode?1:0]; });
