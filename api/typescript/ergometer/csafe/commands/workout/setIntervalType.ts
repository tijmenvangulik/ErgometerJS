import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { IntervalType } from "../../../typedefinitions.js";

export interface ICommandsIntervalTypeParams extends ICommandParamsBase {
   value: IntervalType;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setIntervalType(params: ICommandsIntervalTypeParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandsIntervalTypeParams>("setIntervalType",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_INTERVALTYPE,
    (params) => { return [params.value]; });
