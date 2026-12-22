import { type ICommandParamsBase, type SlaveState } from "../../command_core.js";
export interface ICommandGetStatus extends ICommandParamsBase {
    onDataReceived: (state: SlaveState) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the public csafe state of the monitor (ready, idle, in use, finished ...) */
        getStatus(params: ICommandGetStatus): IBuffer;
    }
}
