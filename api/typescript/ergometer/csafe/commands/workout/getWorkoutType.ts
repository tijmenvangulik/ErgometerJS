import * as defs from "../../typedefinitions.js";
import { registerStandardGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutType } from "../../../typedefinitions.js";

export interface ICommandGetWorkoutType extends ICommandParamsBase {
    onDataReceived: (value: WorkoutType) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getWorkoutType(params: ICommandParamsBase): IBuffer;
    }
}

registerStandardGetConfig<ICommandGetWorkoutType, WorkoutType>("getWorkoutType",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_WORKOUTTYPE,
    data=>data.getUint8(0));
