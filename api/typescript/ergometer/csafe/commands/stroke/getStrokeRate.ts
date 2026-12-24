import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetStrokeRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Stroke rate, in strokes per minute.
         *
         * Command: CSAFE_PM_GET_STROKE_RATE (0xB3), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0, strokes/min.
         */
        getStrokeRate(params: ICommandGetStrokeRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetStrokeRate, number>("getStrokeRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKERATE,
    (data) => { return data.getUint8(0); });
