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
        /**
         * Set the split duration of the workout: time in 0.01 seconds, distance in meters,
         * calories in calories.
         * Limits: at least 20 seconds or 100 m, and at most 30 splits per workout (PM3/PM4) or
         * 50 (PM5); not longer than the workout goal.
         * For a variable interval workout with undefined rest, set a split distance of 0.
         *
         * Command: CSAFE_PM_SET_SPLITDURATION (0x05), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 duration type (0 time, 0x40 calories, 0x80 distance, 0xC0 watt-minutes),
         * bytes 1-4 duration (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setSplitDuration(params: ICommandSetSplitDurationParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetSplitDurationParams>("setSplitDuration",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_SPLITDURATION,
    (params) => { return [params.durationType,utils.getByte(params.value, 3),utils.getByte(params.value, 2),utils.getByte(params.value, 1),utils.getByte(params.value, 0)]; });
