import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetSplitAvgStrokeRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average stroke rate of the current split/interval */
        getSplitAvgStrokeRate(params: ICommandGetSplitAvgStrokeRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetSplitAvgStrokeRate, number>("getSplitAvgStrokeRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLIT_AVG_STROKERATE,
    (data) => { return data.getUint8(0); });
