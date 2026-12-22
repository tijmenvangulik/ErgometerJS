import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetLastRestDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** distance of the last rest interval in meters */
        getLastRestDistance(params: ICommandGetLastRestDistance): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetLastRestDistance, number>("getLastRestDistance",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_LASTRESTDISTANCE,
    (data) => { return data.getUint32(0, false); });
