import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandSetDisplayStringParams extends ICommandParamsBase {
    value: string;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Show a text on the display of the PM (max 32 characters, bluetooth max 13).
         * Experimental: the PM5 accepts the command but does not show the text yet, also not after
         * setScreenState({screenType:ScreenType.Csave, value:ScreenValueCsafe.Custom}).
         *
         * Command: CSAFE_PM_SET_DISPLAYSTRING (0x35), C2 proprietary, sent in the CSAFE_SETPMDATA_CMD (0x77) wrapper.
         * Sends: one byte per character, up to 32 characters.
         * Response: none, only the status byte of the frame.
         */
        setDisplayString(params: ICommandSetDisplayStringParams): IBuffer;
    }
}
