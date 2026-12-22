import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetRestDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** rest distance in meters */
        getRestDistance(params: ICommandGetRestDistance): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetRestDistance, number>("getRestDistance",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_RESTDISTANCE,
    (data) => { return data.getUint16(0, false); });
