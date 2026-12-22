import { type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutDurationType } from "../../../typedefinitions.js";
export interface IWorkoutDuration {
    durationType: WorkoutDurationType;
    value: number;
}
export interface ICommandGetWorkoutDuration extends ICommandParamsBase {
    onDataReceived: (value: IWorkoutDuration) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the programmed workout duration, the counterpart of setWorkoutDuration */
        getWorkoutDuration(params: ICommandGetWorkoutDuration): IBuffer;
    }
}
