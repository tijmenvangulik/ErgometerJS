import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { ScreenType, ScreenValue, ScreenValueCsafe } from "../../../typedefinitions.js";

export interface ICommandSetScreenStateParams extends ICommandParamsBase {
    screenType: ScreenType,
    /** ScreenValue for screen type Workout, ScreenValueCsafe for screen type Csave */
    value: ScreenValue | ScreenValueCsafe
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Change the screen of the PM, for example to start a programmed workout
         * (Workout, PrepareToRowWorkout) or to end the current one (Workout, TerminateWorkout).
         * Works on usb and bluetooth.
         * The PM answers at once, but handles the command later (its user interface runs at 2-5 Hz):
         * wait about a second, or poll getScreenStateStatus.
         *
         * Command: CSAFE_PM_SET_SCREENSTATE (0x13), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 screen type (0 none, 1 workout, 2 race, 3 csafe, 4 diagnostic, 5 manufacturing),
         * byte 1 screen value (ScreenValue for workout, ScreenValueCsafe for csafe).
         * Response: none, only the status byte of the frame.
         */
        setScreenState(params: ICommandSetScreenStateParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetScreenStateParams>("setScreenState",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_SCREENSTATE,
    (params) => { return [utils.getByte(params.screenType, 0),utils.getByte(params.value, 0)]; });
