import * as defs from "../../typedefinitions.js";
import { registerStandardShortCommand, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

//this command has no response data, only the status byte is returned
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Reset the public CSAFE state machine.
         *
         * Command: CSAFE_RESET_CMD (0x81), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        reset(params? : ICommandParamsBase) : IBuffer;
    }
}

registerStandardShortCommand("reset",defs.SHORT_CTRL_CMDS.RESET_CMD);
