import * as defs from "../../typedefinitions.js";
import { registerStandardSet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandTimeParams extends ICommandParamsBase {
    hour: number;
    minute: number;
    second: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the time of the PM.
         *
         * Command: CSAFE_SETTIME_CMD (0x11), public CSAFE long command.
         * Sends: byte 0 hour, byte 1 minute, byte 2 second.
         * Response: none, only the status byte of the frame.
         */
        setTime(params: ICommandTimeParams): IBuffer;
    }
}

registerStandardSet<ICommandTimeParams>("setTime",
    defs.LONG_CFG_CMDS.SETTIME_CMD,
    (params) => { return [params.hour, params.minute, params.second]; });
