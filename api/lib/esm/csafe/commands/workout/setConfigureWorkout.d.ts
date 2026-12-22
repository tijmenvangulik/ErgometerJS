import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandsetConfigureWorkoutParams extends ICommandParamsBase {
    programmingMode: boolean;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setConfigureWorkout(params: ICommandsetConfigureWorkoutParams): IBuffer;
    }
}
