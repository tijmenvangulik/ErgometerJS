import { type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutType } from "../../../typedefinitions.js";
export interface ICommandSetWorkoutTypeParams extends ICommandParamsBase {
    value: WorkoutType;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setWorkoutType(params: ICommandSetWorkoutTypeParams): IBuffer;
    }
}
