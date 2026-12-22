import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetTotalAvgStrokeRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average stroke rate of the workout */
        getTotalAvgStrokeRate(params: ICommandGetTotalAvgStrokeRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetTotalAvgStrokeRate, number>("getTotalAvgStrokeRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_AVG_STROKERATE,
    (data) => { return data.getUint8(0); });
