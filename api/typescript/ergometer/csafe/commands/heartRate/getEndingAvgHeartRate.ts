import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetEndingAvgHeartRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average heart rate of the current split/interval */
        getEndingAvgHeartRate(params: ICommandGetEndingAvgHeartRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetEndingAvgHeartRate, number>("getEndingAvgHeartRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_ENDING_AVG_HEARTRATE,
    (data) => { return data.getUint8(0); });
