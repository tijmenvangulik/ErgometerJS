import { type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutDurationType } from "../../../typedefinitions.js";
export interface ICommandSetSplitDurationParams extends ICommandParamsBase {
    durationType: WorkoutDurationType;
    value: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setSplitDuration(params: ICommandSetSplitDurationParams): IBuffer;
    }
}
