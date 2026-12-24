import * as defs from "../../typedefinitions.js";
import { asciiToBytes, registerStandardProprietarySetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandSetDisplayStringParams extends ICommandParamsBase {
    value: string;  //max 32 characters, over bluetooth max 13 (a request must fit in one 20 byte packet)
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

registerStandardProprietarySetData<ICommandSetDisplayStringParams>("setDisplayString",
    defs.PM_LONG_PUSH_DATA_CMDS.PM_SET_DISPLAYSTRING,
    (params) => {
        //a set command always needs data, an empty text would give a frame without a length byte
        var text = (params.value || " ").substr(0, 32);
        return asciiToBytes(text, text.length); });
