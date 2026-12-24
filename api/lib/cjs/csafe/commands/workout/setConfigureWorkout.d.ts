import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandsetConfigureWorkoutParams extends ICommandParamsBase {
    programmingMode: boolean;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Enable or disable the workout programming mode. In the examples of the spec it is sent
         * after the parameters of the workout (or of each interval), followed by
         * setScreenState(Workout, PrepareToRowWorkout).
         *
         * Command: CSAFE_PM_CONFIGURE_WORKOUT (0x14), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 programming mode (0 disable, 1 enable).
         * Response: none, only the status byte of the frame.
         */
        setConfigureWorkout(params: ICommandsetConfigureWorkoutParams): IBuffer;
    }
}
