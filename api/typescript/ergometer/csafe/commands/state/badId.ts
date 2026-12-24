import * as defs from "../../typedefinitions.js";
import { registerStandardShortCommand, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

//this command has no response data, only the status byte is returned
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Public CSAFE state machine command BADID.
         *
         * Command: CSAFE_BADID_CMD (0x88), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        badId(params? : ICommandParamsBase) : IBuffer;
    }
}

registerStandardShortCommand("badId",defs.SHORT_CTRL_CMDS.BADID_CMD);
