import * as defs from "../../typedefinitions.js";
import { registerStandardSet, type IBuffer, type ICommandSetStandardValue } from "../../command_core.js";

declare module "../../command_core.js" {
    interface IBuffer {
        setTimeout(params: ICommandSetStandardValue): IBuffer;
    }
}

registerStandardSet<ICommandSetStandardValue>("setTimeout",
    defs.LONG_CFG_CMDS.SETTIMEOUT_CMD,
    (params) => { return [params.value]; });
