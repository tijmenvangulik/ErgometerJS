import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetTotalRestTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** total rest time in 0.01 seconds */
        getTotalRestTime(params: ICommandGetTotalRestTime): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetTotalRestTime, number>("getTotalRestTime",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_RESTTIME,
    (data) => { return data.getUint32(0, false); });
