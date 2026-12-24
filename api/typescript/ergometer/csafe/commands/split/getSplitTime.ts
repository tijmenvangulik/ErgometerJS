import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetSplitTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Elapsed time of the current split.
         *
         * Command: CSAFE_PM_GET_SPLITTIME (0xB9), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, elapsed time per split (most significant byte first).
         * The spec gives no unit; on a PM5 it is 0.01 seconds.
         */
        getSplitTime(params: ICommandGetSplitTime): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetSplitTime, number>("getSplitTime",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLITTIME,
    (data) => { return data.getUint32(0, false); });
