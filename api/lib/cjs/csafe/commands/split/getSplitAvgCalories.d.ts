import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetSplitAvgCalories extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average calories of the current split */
        getSplitAvgCalories(params: ICommandGetSplitAvgCalories): IBuffer;
    }
}
