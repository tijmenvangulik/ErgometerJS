import * as defs from "../../typedefinitions.js";
import { registerStandardGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutType } from "../../../typedefinitions.js";

export interface ICommandGetWorkoutType extends ICommandParamsBase {
    onDataReceived: (value: WorkoutType) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The type of the workout, the counterpart of setWorkoutType.
         *
         * Command: CSAFE_PM_GET_WORKOUTTYPE (0x89), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: byte 0, workout type (see WorkoutType).
         */
        getWorkoutType(params: ICommandGetWorkoutType): IBuffer;
    }
}

registerStandardGetConfig<ICommandGetWorkoutType, WorkoutType>("getWorkoutType",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_WORKOUTTYPE,
    data=>data.getUint8(0));
