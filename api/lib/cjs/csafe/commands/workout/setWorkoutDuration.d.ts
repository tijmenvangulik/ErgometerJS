import { type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutDurationType } from "../../../typedefinitions.js";
export interface ICommandSetWorkoutDurationParams extends ICommandParamsBase {
    durationType: WorkoutDurationType;
    value: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the duration of the workout (or of the interval being programmed): time in
         * 0.01 seconds, distance in meters, calories in calories.
         * When using usb you need to authenticate first (setAuthenticationPassword), please contact
         * Concept2 for this.
         *
         * Command: CSAFE_PM_SET_WORKOUTDURATION (0x03), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 duration type (0 time, 0x40 calories, 0x80 distance, 0xC0 watt-minutes),
         * bytes 1-4 duration (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setWorkoutDuration(params: ICommandSetWorkoutDurationParams): IBuffer;
    }
}
