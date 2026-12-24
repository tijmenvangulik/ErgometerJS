import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetTotalAvg500mPace extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Average pace per 500m of the workout.
         *
         * Command: CSAFE_PM_GET_TOTAL_AVG_500MPACE (0xAF), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, total average pace per 500m (most significant byte first).
         * The spec gives no unit; on a PM5 it is 0.01 seconds.
         */
        getTotalAvg500mPace(params: ICommandGetTotalAvg500mPace): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetTotalAvg500mPace, number>("getTotalAvg500mPace",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_AVG_500MPACE,
    (data) => { return data.getUint32(0, false); });
