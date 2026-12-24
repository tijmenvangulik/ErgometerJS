import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetTotalRestTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Total rest time of the workout.
         *
         * Command: CSAFE_PM_GET_TOTAL_RESTTIME (0xA2), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, total rest time (most significant byte first).
         * The spec gives no unit; on a PM5 it is 0.01 seconds.
         */
        getTotalRestTime(params: ICommandGetTotalRestTime): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetTotalRestTime, number>("getTotalRestTime",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_RESTTIME,
    (data) => { return data.getUint32(0, false); });
