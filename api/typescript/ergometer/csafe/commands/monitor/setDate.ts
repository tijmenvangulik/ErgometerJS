import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardSet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandDateParams extends ICommandParamsBase {
    year: number;
    month: number;
    day: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setDate(params: ICommandDateParams): IBuffer;
    }
}

registerStandardSet<ICommandDateParams>("setDate",
    defs.LONG_CFG_CMDS.SETDATE_CMD,
    (params) => { return [utils.getByte(params.year, 0), params.month, params.day]; });
