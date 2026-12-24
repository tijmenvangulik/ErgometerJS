import * as defs from "../../typedefinitions.js";
import { registerStandardGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetWorkoutIntervalCount extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The workout interval count.
         *
         * Command: CSAFE_PM_GET_WORKOUTINTERVALCOUNT (0x9F), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: byte 0, workout interval count.
         */
        getWorkoutIntervalCount(params: ICommandGetWorkoutIntervalCount): IBuffer;
    }
}

registerStandardGetConfig<ICommandGetWorkoutIntervalCount, number>("getWorkoutIntervalCount",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_WORKOUTINTERVALCOUNT,
    data=>data.getUint8(0));
