import * as defs from "../../typedefinitions.js";
import { registerStandardSet, type IBuffer } from "../../command_core.js";
import type { ICommandTimeParams } from "../monitor/setTime.js";

declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the time goal of a public CSAFE workout.
         * Limits: 0:00:20 to 9:59:59. The PM checks the limits when setProgram is sent with Programmed (0); if a value is out of range, the whole workout is rejected (status PrevReject).
         *
         * Command: CSAFE_SETTWORK_CMD (0x20), public CSAFE long command.
         * Sends: byte 0 hours, byte 1 minutes, byte 2 seconds.
         * Response: none, only the status byte of the frame.
         */
        setWork(params: ICommandTimeParams): IBuffer;
    }
}

registerStandardSet<ICommandTimeParams>("setWork",
    defs.LONG_DATA_CMDS.SETTWORK_CMD,
    (params) => { return [params.hour, params.minute, params.second]; });
