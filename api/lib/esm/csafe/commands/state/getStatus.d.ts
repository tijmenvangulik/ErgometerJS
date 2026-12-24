import { type ICommandParamsBase, type SlaveState } from "../../command_core.js";
export interface ICommandGetStatus extends ICommandParamsBase {
    onDataReceived: (state: SlaveState) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The public CSAFE state of the PM (ready, idle, in use, finished ...).
         *
         * Command: CSAFE_GETSTATUS_CMD (0x80), public CSAFE short command.
         * Response: the status byte; the state is in the lowest 4 bits (mask 0x0F): 0 error, 1 ready,
         * 2 idle, 3 have id, 5 in use, 6 pause, 7 finished, 8 manual, 9 offline.
         */
        getStatus(params: ICommandGetStatus): IBuffer;
    }
}
