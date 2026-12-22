import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetSplitTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** elapsed time of the current split in 0.01 seconds */
        getSplitTime(params: ICommandGetSplitTime): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetSplitTime, number>("getSplitTime",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLITTIME,
    (data) => { return data.getUint32(0, false); });
