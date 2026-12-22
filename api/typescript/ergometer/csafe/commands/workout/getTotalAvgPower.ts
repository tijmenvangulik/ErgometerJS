import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetTotalAvgPower extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average power of the workout in watts */
        getTotalAvgPower(params: ICommandGetTotalAvgPower): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetTotalAvgPower, number>("getTotalAvgPower",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_AVG_POWER,
    (data) => { return data.getUint32(0, false); });
