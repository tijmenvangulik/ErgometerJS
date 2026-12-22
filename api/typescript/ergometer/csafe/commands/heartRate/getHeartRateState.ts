import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetHeartRateState extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the heart rate state */
        getHeartRateState(params: ICommandGetHeartRateState): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetHeartRateState, number>("getHeartRateState",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_HEARTRATESTATE,
    (data) => { return data.getUint8(0); });
