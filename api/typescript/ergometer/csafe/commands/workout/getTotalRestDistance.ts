import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetTotalRestDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** total rest distance in meters */
        getTotalRestDistance(params: ICommandGetTotalRestDistance): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetTotalRestDistance, number>("getTotalRestDistance",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_RESTDISTANCE,
    (data) => { return data.getUint32(0, false); });
