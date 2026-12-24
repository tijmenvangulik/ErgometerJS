import * as defs from "../../typedefinitions.js";
import { registerStandardShortCommand, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

//this command has no response data, only the status byte is returned
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Move the public CSAFE state machine to the finished state.
         *
         * Command: CSAFE_GOFINISHED_CMD (0x86), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        goFinished(params? : ICommandParamsBase) : IBuffer;
    }
}

registerStandardShortCommand("goFinished",defs.SHORT_CTRL_CMDS.GOFINISHED_CMD);
