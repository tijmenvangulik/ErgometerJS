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
        /**
         * The programmed workout duration, the counterpart of setWorkoutDuration.
         *
         * Command: CSAFE_PM_GET_WORKOUTDURATION (0xE8), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0 duration type (0 time, 0x40 calories, 0x80 distance, 0xC0 watt-minutes),
         * bytes 1-4 duration (most significant byte first).
         */
        getWorkoutDuration(params: ICommandGetWorkoutDuration): IBuffer;
    }
}
