import * as defs from "../../typedefinitions.js";
import { registerStandardGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { IntervalType } from "../../../typedefinitions.js";

export interface ICommandGetWorkoutIntervalType extends ICommandParamsBase {
    onDataReceived: (value: IntervalType) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The type of the current interval.
         *
         * Command: CSAFE_PM_GET_INTERVALTYPE (0x8E), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: byte 0, interval type (see IntervalType; 255 means none).
         */
        getWorkoutIntervalType(params: ICommandGetWorkoutIntervalType): IBuffer;
    }
}

registerStandardGetConfig<ICommandGetWorkoutIntervalType, IntervalType>("getWorkoutIntervalType",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_INTERVALTYPE,
    data=>data.getUint8(0));
