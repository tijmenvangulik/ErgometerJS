import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardSet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { Program } from "../../../typedefinitions.js";

export interface ICommandProgramParams extends ICommandParamsBase {
    value: Program
}
declare module "../../command_core.js" {
    interface IBuffer {
        setProgram(params: ICommandProgramParams): IBuffer;
    }
}

registerStandardSet<ICommandProgramParams>("setProgram",
    defs.LONG_DATA_CMDS.SETPROGRAM_CMD,
    (params) => { return [utils.getByte(params.value, 0), 0]; });
