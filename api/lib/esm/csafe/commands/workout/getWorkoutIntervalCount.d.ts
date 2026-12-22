import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetWorkoutIntervalCount extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getWorkoutIntervalCount(params: ICommandParamsBase): IBuffer;
    }
}
