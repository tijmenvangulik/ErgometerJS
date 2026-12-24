import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetAvgHeartRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Average heart rate of the workout, in beats per minute.
         *
         * Command: CSAFE_PM_GET_AVG_HEART_RATE (0xB6), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0, average beats/min.
         */
        getAvgHeartRate(params: ICommandGetAvgHeartRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetAvgHeartRate, number>("getAvgHeartRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_AVG_HEARTRATE,
    (data) => { return data.getUint8(0); });
