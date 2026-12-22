import * as defs from "../../typedefinitions.js";
import { asciiToBytes, registerStandardProprietarySetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandSetDisplayStringParams extends ICommandParamsBase {
    value: string;  //max 32 characters, over bluetooth max 13 (a request must fit in one 20 byte packet)
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** show a text on the display of the monitor (max 32 characters, bluetooth max 13)
         * experimental: the PM5 accepts the command but does not show the text yet, also not after
         * setScreenState({screenType:ScreenType.Csave, value:ScreenValueCsafe.Custom}) */
        setDisplayString(params: ICommandSetDisplayStringParams): IBuffer;
    }
}

registerStandardProprietarySetData<ICommandSetDisplayStringParams>("setDisplayString",
    defs.PM_LONG_PUSH_DATA_CMDS.PM_SET_DISPLAYSTRING,
    (params) => {
        //a set command always needs data, an empty text would give a frame without a length byte
        var text = (params.value || " ").substr(0, 32);
        return asciiToBytes(text, text.length); });
