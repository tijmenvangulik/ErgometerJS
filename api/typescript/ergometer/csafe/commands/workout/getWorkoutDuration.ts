import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { WorkoutDurationType } from "../../../typedefinitions.js";

export interface IWorkoutDuration {
    durationType: WorkoutDurationType;
    value: number;  //time in 0.01 seconds, distance in meters (same units as setWorkoutDuration)
}
export interface ICommandGetWorkoutDuration extends ICommandParamsBase {
    onDataReceived: (value: IWorkoutDuration) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the programmed workout duration, the counterpart of setWorkoutDuration */
        getWorkoutDuration(params: ICommandGetWorkoutDuration): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetWorkoutDuration, IWorkoutDuration>("getWorkoutDuration",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_WORKOUTDURATION,
    (data) => { return { durationType: data.getUint8(0), value: data.getUint32(1, false) }; });
