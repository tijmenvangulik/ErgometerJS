import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetSplitAvgCaloricBurnRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average caloric burn rate of the current split in calories per hour */
        getSplitAvgCaloricBurnRate(params: ICommandGetSplitAvgCaloricBurnRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetSplitAvgCaloricBurnRate, number>("getSplitAvgCaloricBurnRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLIT_AVG_CALORICBURNRATE,
    (data) => { return data.getUint32(0, false); });
