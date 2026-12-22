import * as defs from "../../typedefinitions.js";
import { registerStandardGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetWorkoutIntervalRestTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getWorkoutIntervalRestTime(params: ICommandParamsBase): IBuffer;
    }
}

registerStandardGetConfig<ICommandGetWorkoutIntervalRestTime, number>("getWorkoutIntervalRestTime",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_RESTTIME,
    data=>data.getUint16(0,true));
