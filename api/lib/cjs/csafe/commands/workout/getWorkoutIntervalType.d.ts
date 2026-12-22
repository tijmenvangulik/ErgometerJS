import { type ICommandParamsBase } from "../../command_core.js";
import type { IntervalType } from "../../../typedefinitions.js";
export interface ICommandGetWorkoutIntervalType extends ICommandParamsBase {
    onDataReceived: (value: IntervalType) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getWorkoutIntervalType(params: ICommandParamsBase): IBuffer;
    }
}
