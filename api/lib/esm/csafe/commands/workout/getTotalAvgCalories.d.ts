import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetTotalAvgCalories extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average calories of the workout */
        getTotalAvgCalories(params: ICommandGetTotalAvgCalories): IBuffer;
    }
}
