import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetTotalWorkDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** total work distance in meters */
        getTotalWorkDistance(params: ICommandGetTotalWorkDistance): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetTotalWorkDistance, number>("getTotalWorkDistance",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_WORKDISTANCE,
    (data) => { return data.getUint32(0, false); });
