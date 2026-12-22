import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetStrokePower extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** power of the last stroke in watts */
        getStrokePower(params: ICommandGetStrokePower): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetStrokePower, number>("getStrokePower",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKE_POWER,
    (data) => { return data.getUint32(0, false); });
