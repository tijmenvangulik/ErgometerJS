import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetAvgHeartRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average heart rate in beats per minute */
        getAvgHeartRate(params: ICommandGetAvgHeartRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetAvgHeartRate, number>("getAvgHeartRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_AVG_HEARTRATE,
    (data) => { return data.getUint8(0); });
