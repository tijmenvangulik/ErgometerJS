import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetSplitAvgStrokeRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Average stroke rate of the current split or interval, in strokes per minute.
         *
         * Command: CSAFE_PM_GET_SPLIT_AVG_STROKERATE (0xB4), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0, split/interval average strokes/min.
         */
        getSplitAvgStrokeRate(params: ICommandGetSplitAvgStrokeRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetSplitAvgStrokeRate, number>("getSplitAvgStrokeRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLIT_AVG_STROKERATE,
    (data) => { return data.getUint8(0); });
