import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetStrokeCaloricBurnRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** caloric burn rate of the last stroke in calories per hour */
        getStrokeCaloricBurnRate(params: ICommandGetStrokeCaloricBurnRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetStrokeCaloricBurnRate, number>("getStrokeCaloricBurnRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKE_CALORICBURNRATE,
    (data) => { return data.getUint32(0, false); });
