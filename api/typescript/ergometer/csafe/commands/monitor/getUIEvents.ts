import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetUIEvents extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The user interface events (button presses) of the PM, as a 16 bit value.
         *
         * Command: CSAFE_PM_GET_UI_EVENTS (0x6D), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Sends: byte 0, 0 (unused).
         * Response: bytes 0-1 user interface events (most significant byte first).
         * The spec does not define the bits.
         */
        getUIEvents(params: ICommandGetUIEvents): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetUIEvents, number>("getUIEvents",
    defs.PM_LONG_PULL_DATA_CMDS.PM_GET_UI_EVENTS,
    (data) => { return data.getUint16(0, false); },
    (params) => { return [0]; });
