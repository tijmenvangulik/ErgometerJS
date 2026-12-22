import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetStrokeRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** stroke rate in strokes per minute */
        getStrokeRate(params: ICommandGetStrokeRate): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetStrokeRate, number>("getStrokeRate",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKERATE,
    (data) => { return data.getUint8(0); });
