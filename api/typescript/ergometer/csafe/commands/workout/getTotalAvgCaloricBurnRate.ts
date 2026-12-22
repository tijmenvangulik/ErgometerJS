import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetTotalAvgCaloricBurnRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average caloric burn rate of the workout in calories per hour */
        getTotalAvgCaloricBurnRate(params: ICommandGetTotalAvgCaloricBurnRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetTotalAvgCaloricBurnRate, number>("getTotalAvgCaloricBurnRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_AVG_CALORICBURNRATE,
    (data) => { return data.getUint32(0, false); });
