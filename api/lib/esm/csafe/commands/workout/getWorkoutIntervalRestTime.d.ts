import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetWorkoutIntervalRestTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getWorkoutIntervalRestTime(params: ICommandParamsBase): IBuffer;
    }
}
