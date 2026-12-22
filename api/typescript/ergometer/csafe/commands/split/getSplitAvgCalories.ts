import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetSplitAvgCalories extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average calories of the current split */
        getSplitAvgCalories(params: ICommandGetSplitAvgCalories): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetSplitAvgCalories, number>("getSplitAvgCalories",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLIT_AVG_CALORIES,
    (data) => { return data.getUint32(0, false); });
