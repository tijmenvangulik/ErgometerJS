import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutDurationType } from "../../../typedefinitions.js";

export interface ICommandSetWorkoutDurationParams extends ICommandParamsBase {
    durationType: WorkoutDurationType;
    value: number;//when the value is a time it is in 0.01 seconds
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

registerStandardProprietarySetConfig<ICommandSetWorkoutDurationParams>("setWorkoutDuration",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_WORKOUTDURATION,
    (params) => { return [params.durationType,utils.getByte(params.value, 3),utils.getByte(params.value, 2),utils.getByte(params.value, 1),utils.getByte(params.value, 0)]; });
