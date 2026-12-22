import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetStroke500mPace extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** pace per 500m of the last stroke in 0.01 seconds */
        getStroke500mPace(params: ICommandGetStroke500mPace): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetStroke500mPace, number>("getStroke500mPace",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKE_500MPACE,
    (data) => { return data.getUint32(0, false); });
