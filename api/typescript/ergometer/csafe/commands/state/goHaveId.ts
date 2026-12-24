import * as defs from "../../typedefinitions.js";
import { registerStandardShortCommand, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

//this command has no response data, only the status byte is returned
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Move the public CSAFE state machine to the have id state. The PM returns to the idle
         * state after the have id timeout (see setTimeout, default 10 seconds).
         *
         * Command: CSAFE_GOHAVEID_CMD (0x83), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        goHaveId(params? : ICommandParamsBase) : IBuffer;
    }
}

registerStandardShortCommand("goHaveId",defs.SHORT_CTRL_CMDS.GOHAVEID_CMD);
