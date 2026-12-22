import * as defs from "../../typedefinitions.js";
import { registerStandardShortCommand, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

//this command has no response data, only the status byte is returned
declare module "../../command_core.js" {
    interface IBuffer {
        goHaveId(params? : ICommandParamsBase) : IBuffer;
    }
}

registerStandardShortCommand("goHaveId",defs.SHORT_CTRL_CMDS.GOHAVEID_CMD);
