import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutDurationType } from "../../../typedefinitions.js";

export interface ICommandSetSplitDurationParams extends ICommandParamsBase {
    durationType: WorkoutDurationType;
    value: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setSplitDuration(params: ICommandSetSplitDurationParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetSplitDurationParams>("setSplitDuration",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_SPLITDURATION,
    (params) => { return [params.durationType,utils.getByte(params.value, 3),utils.getByte(params.value, 2),utils.getByte(params.value, 1),utils.getByte(params.value, 0)]; });
