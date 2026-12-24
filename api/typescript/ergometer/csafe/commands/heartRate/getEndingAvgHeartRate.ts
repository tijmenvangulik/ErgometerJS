import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetEndingAvgHeartRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Average heart rate of the current split or interval, in beats per minute.
         *
         * Command: CSAFE_PM_GET_ENDING_AVG_HEARTRATE (0xB7), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0, split/interval average beats/min.
         */
        getEndingAvgHeartRate(params: ICommandGetEndingAvgHeartRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetEndingAvgHeartRate, number>("getEndingAvgHeartRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_ENDING_AVG_HEARTRATE,
    (data) => { return data.getUint8(0); });
