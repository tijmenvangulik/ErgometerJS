import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandsWorkoutIntervalCountParams extends ICommandParamsBase {
    value: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the index of the interval that is being programmed, for a variable interval workout.
         * The first interval has index 0. Send it before the parameters of each interval.
         *
         * Command: CSAFE_PM_SET_WORKOUTINTERVALCOUNT (0x18), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0, interval count (index).
         * Response: none, only the status byte of the frame.
         */
        setWorkoutIntervalCount(params: ICommandsWorkoutIntervalCountParams): IBuffer;
    }
}
