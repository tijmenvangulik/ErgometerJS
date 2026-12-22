import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetStrokeRateState extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the stroke rate state */
        getStrokeRateState(params: ICommandGetStrokeRateState): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetStrokeRateState, number>("getStrokeRateState",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKERATESTATE,
    (data) => { return data.getUint8(0); });
