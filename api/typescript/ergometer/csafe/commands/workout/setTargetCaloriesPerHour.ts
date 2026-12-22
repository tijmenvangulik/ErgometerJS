import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandssTargetCaloriesPerHourParams extends ICommandParamsBase {
  value: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setTargetCaloriesPerHour(params: ICommandssTargetCaloriesPerHourParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandssTargetCaloriesPerHourParams>("setTargetCaloriesPerHour",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_TARGETCALSPERHR,
    (params) => { return [utils.getByte(params.value, 1),utils.getByte(params.value, 0)]; });
