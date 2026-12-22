import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetTargetPaceTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** target pace time in 0.01 seconds, the counterpart of setTargetPaceTime */
        getTargetPaceTime(params: ICommandGetTargetPaceTime): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetTargetPaceTime, number>("getTargetPaceTime",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TARGETPACETIME,
    (data) => { return data.getUint32(0, false); });
