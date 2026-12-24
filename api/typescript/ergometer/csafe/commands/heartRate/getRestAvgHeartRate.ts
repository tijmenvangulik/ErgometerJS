import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetRestAvgHeartRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Average heart rate of the rest interval, in beats per minute.
         *
         * Command: CSAFE_PM_GET_REST_AVG_HEARTRATE (0xB8), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0, rest interval average beats/min.
         */
        getRestAvgHeartRate(params: ICommandGetRestAvgHeartRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetRestAvgHeartRate, number>("getRestAvgHeartRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_REST_AVG_HEARTRATE,
    (data) => { return data.getUint8(0); });
