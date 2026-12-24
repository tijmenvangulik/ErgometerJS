import * as defs from "../../typedefinitions.js";
import { registerStandardGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutState } from "../../../typedefinitions.js";

export interface ICommandGetWorkoutState extends ICommandParamsBase {
    onDataReceived: (value: WorkoutState) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The state of the workout.
         *
         * Command: CSAFE_PM_GET_WORKOUTSTATE (0x8D), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: byte 0: 0 wait to begin, 1 workout row, 2 countdown pause, 3 interval rest,
         * 4 interval work time, 5 interval work distance, 6 interval rest end to work time,
         * 7 interval rest end to work distance, 8 interval work time to rest,
         * 9 interval work distance to rest, 10 workout end, 11 terminate, 12 workout logged, 13 rearm.
         */
        getWorkoutState(params: ICommandGetWorkoutState): IBuffer;
    }
}

registerStandardGetConfig<ICommandGetWorkoutState, WorkoutState>("getWorkoutState",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_WORKOUTSTATE,
    data=>data.getUint8(0));
