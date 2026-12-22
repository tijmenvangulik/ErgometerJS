import { type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutState } from "../../../typedefinitions.js";
export interface ICommandGetWorkoutState extends ICommandParamsBase {
    onDataReceived: (value: WorkoutState) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getWorkoutState(params: ICommandParamsBase): IBuffer;
    }
}
