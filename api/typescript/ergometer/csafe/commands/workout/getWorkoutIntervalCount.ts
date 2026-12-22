import * as defs from "../../typedefinitions.js";
import { registerStandardGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetWorkoutIntervalCount extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getWorkoutIntervalCount(params: ICommandParamsBase): IBuffer;
    }
}

registerStandardGetConfig<ICommandGetWorkoutIntervalCount, number>("getWorkoutIntervalCount",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_WORKOUTINTERVALCOUNT,
    data=>data.getUint8(0));
