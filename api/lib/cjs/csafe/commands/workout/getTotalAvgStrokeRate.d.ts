import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetTotalAvgStrokeRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average stroke rate of the workout */
        getTotalAvgStrokeRate(params: ICommandGetTotalAvgStrokeRate): IBuffer;
    }
}
