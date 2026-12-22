import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutDurationType } from "../../../typedefinitions.js";

export interface ICommandSetWorkoutDurationParams extends ICommandParamsBase {
    durationType: WorkoutDurationType;
    value: number;//when the value is a time it is in 0.01 seconds
}
declare module "../../command_core.js" {
    interface IBuffer {

        //when using usb you need to authenticate first, please contact concept2 for this, this is not documented
        setWorkoutDuration(params: ICommandSetWorkoutDurationParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetWorkoutDurationParams>("setWorkoutDuration",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_WORKOUTDURATION,
    (params) => { return [params.durationType,utils.getByte(params.value, 3),utils.getByte(params.value, 2),utils.getByte(params.value, 1),utils.getByte(params.value, 0)]; });
