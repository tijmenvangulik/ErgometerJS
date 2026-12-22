import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandsWorkoutIntervalCountParams extends ICommandParamsBase {
    value: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setWorkoutIntervalCount(params: ICommandsWorkoutIntervalCountParams): IBuffer;
    }
}
