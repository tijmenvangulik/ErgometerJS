import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutType } from "../../../typedefinitions.js";

export interface ICommandSetWorkoutTypeParams extends ICommandParamsBase {
    value: WorkoutType
}
declare module "../../command_core.js" {
    interface IBuffer {
        setWorkoutType(params: ICommandSetWorkoutTypeParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetWorkoutTypeParams>("setWorkoutType",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_WORKOUTTYPE,
    (params) => { return [utils.getByte(params.value, 0)]; });
