import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandsetRestDurationParams extends ICommandParamsBase {
    value: number;//when the value is a time it is in seconds
}
declare module "../../command_core.js" {
    interface IBuffer {
        setRestDuration(params: ICommandsetRestDurationParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandsetRestDurationParams>("setRestDuration",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_RESTDURATION,
    (params) => { return [utils.getByte(params.value, 1),utils.getByte(params.value, 0)]; });
