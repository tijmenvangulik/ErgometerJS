import { type ICommandParamsBase } from "../../command_core.js";
import type { ScreenType, ScreenValue } from "../../../typedefinitions.js";
export interface IScreenStateStatus {
    screenType: ScreenType;
    screenValue: ScreenValue;
    status: number;
}
export interface ICommandGetScreenStateStatus extends ICommandParamsBase {
    onDataReceived: (value: IScreenStateStatus) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The status of the last screen state command (setScreenState). Poll it to know when
         * the PM has finished the command.
         *
         * Command: CSAFE_PM_GET_SCREENSTATESTATUS (0x86), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0 screen type, byte 1 screen value, byte 2 status
         * (0 inactive or done, 1 pending, 2 in progress).
         */
        getScreenStateStatus(params: ICommandGetScreenStateStatus): IBuffer;
    }
}
