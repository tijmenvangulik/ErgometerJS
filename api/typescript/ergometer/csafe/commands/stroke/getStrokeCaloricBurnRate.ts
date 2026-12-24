import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetStrokeCaloricBurnRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Caloric burn rate of the last stroke, in calories per hour.
         *
         * Command: CSAFE_PM_GET_STROKE_CALORICBURNRATE (0xAA), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, stroke cals/hr (most significant byte first).
         */
        getStrokeCaloricBurnRate(params: ICommandGetStrokeCaloricBurnRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetStrokeCaloricBurnRate, number>("getStrokeCaloricBurnRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKE_CALORICBURNRATE,
    (data) => { return data.getUint32(0, false); });
