import { type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutDurationType } from "../../../typedefinitions.js";
export interface ICommandSetWorkoutDurationParams extends ICommandParamsBase {
    durationType: WorkoutDurationType;
    value: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setWorkoutDuration(params: ICommandSetWorkoutDurationParams): IBuffer;
    }
}
