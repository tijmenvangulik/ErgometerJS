import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardSet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { Program } from "../../../typedefinitions.js";

export interface ICommandProgramParams extends ICommandParamsBase {
    value: Program
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Select the workout: Programmed (0) uses the goals set before with the public commands
         * (setWork, setDistance, setPower ...), 1-5 the standard list, 6-10 the custom list,
         * 11-15 the favorites.
         * The PM checks the limits when setProgram is sent with Programmed (0); if a value is out of range, the whole workout is rejected (status PrevReject).
         *
         * Command: CSAFE_SETPROGRAM_CMD (0x24), public CSAFE long command.
         * Sends: byte 0 workout number, byte 1 unused (0).
         * Response: none, only the status byte of the frame.
         */
        setProgram(params: ICommandProgramParams): IBuffer;
    }
}

registerStandardSet<ICommandProgramParams>("setProgram",
    defs.LONG_DATA_CMDS.SETPROGRAM_CMD,
    (params) => { return [utils.getByte(params.value, 0), 0]; });
