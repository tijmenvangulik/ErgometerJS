import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetSplitAvgPower extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average power of the current split in watts */
        getSplitAvgPower(params: ICommandGetSplitAvgPower): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetSplitAvgPower, number>("getSplitAvgPower",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLIT_AVG_POWER,
    (data) => { return data.getUint32(0, false); });
