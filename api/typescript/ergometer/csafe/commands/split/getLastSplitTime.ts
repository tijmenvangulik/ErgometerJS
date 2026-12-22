import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetLastSplitTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** elapsed time of the last split in 0.01 seconds */
        getLastSplitTime(params: ICommandGetLastSplitTime): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetLastSplitTime, number>("getLastSplitTime",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_LASTSPLITTIME,
    (data) => { return data.getUint32(0, false); });
