import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetUIEvents extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the user interface events (button presses) of the monitor as a 16 bit value */
        getUIEvents(params: ICommandGetUIEvents): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetUIEvents, number>("getUIEvents",
    defs.PM_LONG_PULL_DATA_CMDS.PM_GET_UI_EVENTS,
    (data) => { return data.getUint16(0, false); },
    (params) => { return [0]; });
