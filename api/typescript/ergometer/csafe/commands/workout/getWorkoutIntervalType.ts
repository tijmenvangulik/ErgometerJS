import * as defs from "../../typedefinitions.js";
import { registerStandardGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { IntervalType } from "../../../typedefinitions.js";

export interface ICommandGetWorkoutIntervalType extends ICommandParamsBase {
    onDataReceived: (value: IntervalType) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getWorkoutIntervalType(params: ICommandParamsBase): IBuffer;
    }
}

registerStandardGetConfig<ICommandGetWorkoutIntervalType, IntervalType>("getWorkoutIntervalType",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_INTERVALTYPE,
    data=>data.getUint8(0));
