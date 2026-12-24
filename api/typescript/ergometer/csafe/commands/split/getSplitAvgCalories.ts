import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetSplitAvgCalories extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Average calories of the current split.
         *
         * Command: CSAFE_PM_GET_SPLIT_AVG_CALORIES (0xAE), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, split average calories (most significant byte first).
         */
        getSplitAvgCalories(params: ICommandGetSplitAvgCalories): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetSplitAvgCalories, number>("getSplitAvgCalories",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLIT_AVG_CALORIES,
    (data) => { return data.getUint32(0, false); });
