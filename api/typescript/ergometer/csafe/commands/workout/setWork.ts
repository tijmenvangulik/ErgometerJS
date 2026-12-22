import * as defs from "../../typedefinitions.js";
import { registerStandardSet, type IBuffer } from "../../command_core.js";
import type { ICommandTimeParams } from "../monitor/setTime.js";

declare module "../../command_core.js" {
    interface IBuffer {
        setWork(params: ICommandTimeParams): IBuffer;
    }
}

registerStandardSet<ICommandTimeParams>("setWork",
    defs.LONG_DATA_CMDS.SETTWORK_CMD,
    (params) => { return [params.hour, params.minute, params.second]; });
