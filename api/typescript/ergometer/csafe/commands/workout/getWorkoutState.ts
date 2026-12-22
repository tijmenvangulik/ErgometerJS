import * as defs from "../../typedefinitions.js";
import { registerStandardGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutState } from "../../../typedefinitions.js";

export interface ICommandGetWorkoutState extends ICommandParamsBase {
    onDataReceived: (value: WorkoutState) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getWorkoutState(params: ICommandParamsBase): IBuffer;
    }
}

registerStandardGetConfig<ICommandGetWorkoutState, WorkoutState>("getWorkoutState",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_WORKOUTSTATE,
    data=>data.getUint8(0));
