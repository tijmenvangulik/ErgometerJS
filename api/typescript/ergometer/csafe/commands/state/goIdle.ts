import * as defs from "../../typedefinitions.js";
import { registerStandardShortCommand, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

//this command has no response data, only the status byte is returned
declare module "../../command_core.js" {
    interface IBuffer {
        goIdle(params? : ICommandParamsBase) : IBuffer;
    }
}

registerStandardShortCommand("goIdle",defs.SHORT_CTRL_CMDS.GOIDLE_CMD);
