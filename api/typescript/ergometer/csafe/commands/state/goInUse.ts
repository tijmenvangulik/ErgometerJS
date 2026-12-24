import * as defs from "../../typedefinitions.js";
import { registerStandardShortCommand, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

//this command has no response data, only the status byte is returned
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Move the public CSAFE state machine to the in use state. On the PM this is also allowed
         * from the ready state (besides idle and have id).
         *
         * Command: CSAFE_GOINUSE_CMD (0x85), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        goInUse(params? : ICommandParamsBase) : IBuffer;
    }
}

registerStandardShortCommand("goInUse",defs.SHORT_CTRL_CMDS.GOINUSE_CMD);
