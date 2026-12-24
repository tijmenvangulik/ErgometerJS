import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetSplitAvgPower extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Average power of the current split, in watts.
         *
         * Command: CSAFE_PM_GET_SPLIT_AVG_POWER (0xAC), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, split average watts (most significant byte first).
         */
        getSplitAvgPower(params: ICommandGetSplitAvgPower): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetSplitAvgPower, number>("getSplitAvgPower",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLIT_AVG_POWER,
    (data) => { return data.getUint32(0, false); });
