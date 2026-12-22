import { type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutType } from "../../../typedefinitions.js";
export interface ICommandGetWorkoutType extends ICommandParamsBase {
    onDataReceived: (value: WorkoutType) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getWorkoutType(params: ICommandParamsBase): IBuffer;
    }
}
