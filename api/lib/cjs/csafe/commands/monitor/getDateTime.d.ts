import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetDateTime extends ICommandParamsBase {
    onDataReceived: (value: Date) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the date and time of the clock of the monitor (local time) */
        getDateTime(params: ICommandGetDateTime): IBuffer;
    }
}
