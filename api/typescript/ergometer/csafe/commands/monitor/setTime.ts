import * as defs from "../../typedefinitions.js";
import { registerStandardSet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandTimeParams extends ICommandParamsBase {
    hour: number;
    minute: number;
    second: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setTime(params: ICommandTimeParams): IBuffer;
    }
}

registerStandardSet<ICommandTimeParams>("setTime",
    defs.LONG_CFG_CMDS.SETTIME_CMD,
    (params) => { return [params.hour, params.minute, params.second]; });
