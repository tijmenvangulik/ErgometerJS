import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetSplitAvg500mPace extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Average pace per 500m of the current split.
         *
         * Command: CSAFE_PM_GET_SPLIT_AVG_500M_PACE (0xAB), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, split average pace per 500m (most significant byte first).
         * The spec gives no unit; on a PM5 it is 0.01 seconds.
         */
        getSplitAvg500mPace(params: ICommandGetSplitAvg500mPace): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetSplitAvg500mPace, number>("getSplitAvg500mPace",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLIT_AVG_500MPACE,
    (data) => { return data.getUint32(0, false); });
