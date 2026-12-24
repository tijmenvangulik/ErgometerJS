import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetWork extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The work time of the workout, passed on in milliseconds (whole seconds).
         *
         * Command: CSAFE_GETTWORK_CMD (0xA0), public CSAFE short command.
         * Response: byte 0 hours, byte 1 minutes, byte 2 seconds.
         */
        getWork(params: ICommandGetWork): IBuffer;
    }
}
