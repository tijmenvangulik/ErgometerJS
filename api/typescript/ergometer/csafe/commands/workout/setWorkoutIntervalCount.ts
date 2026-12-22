import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandsWorkoutIntervalCountParams extends ICommandParamsBase {
    value: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        //set the workout interval index number for a variable interval workout
        //when you program the first interval the index is 0
        setWorkoutIntervalCount(params: ICommandsWorkoutIntervalCountParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandsWorkoutIntervalCountParams>("setWorkoutIntervalCount",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_WORKOUTINTERVALCOUNT,
    (params) => { return [params.value]; });
