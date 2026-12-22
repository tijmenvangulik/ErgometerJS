import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetUIEvents extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the user interface events (button presses) of the monitor as a 16 bit value */
        getUIEvents(params: ICommandGetUIEvents): IBuffer;
    }
}
