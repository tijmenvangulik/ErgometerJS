import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetTotalRestTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** total rest time in 0.01 seconds */
        getTotalRestTime(params: ICommandGetTotalRestTime): IBuffer;
    }
}
