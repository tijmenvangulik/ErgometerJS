import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetRestAvgHeartRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average heart rate of the rest interval */
        getRestAvgHeartRate(params: ICommandGetRestAvgHeartRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetRestAvgHeartRate, number>("getRestAvgHeartRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_REST_AVG_HEARTRATE,
    (data) => { return data.getUint8(0); });
