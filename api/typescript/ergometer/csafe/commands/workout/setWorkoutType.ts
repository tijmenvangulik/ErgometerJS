import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutType } from "../../../typedefinitions.js";

export interface ICommandSetWorkoutTypeParams extends ICommandParamsBase {
    value: WorkoutType
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the type of the workout.
         *
         * Command: CSAFE_PM_SET_WORKOUTTYPE (0x01), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0, workout type (see WorkoutType): 0 just row, 1 just row with splits,
         * 2 fixed distance, 3 fixed distance with splits, 4 fixed time, 5 fixed time with splits,
         * 6 fixed time interval, 7 fixed distance interval, 8 variable interval,
         * 9 variable interval with undefined rest, 10 fixed calorie with splits,
         * 11 fixed watt-minute with splits, 12 fixed calorie interval.
         * Response: none, only the status byte of the frame.
         */
        setWorkoutType(params: ICommandSetWorkoutTypeParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetWorkoutTypeParams>("setWorkoutType",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_WORKOUTTYPE,
    (params) => { return [utils.getByte(params.value, 0)]; });
