import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetProjectedWorkDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** projected work distance in meters */
        getProjectedWorkDistance(params: ICommandGetProjectedWorkDistance): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetProjectedWorkDistance, number>("getProjectedWorkDistance",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_PROJECTED_WORKDISTANCE,
    (data) => { return data.getUint32(0, false); });
