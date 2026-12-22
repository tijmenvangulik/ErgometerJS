import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetProjectedWorkTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** projected work time in 0.01 seconds */
        getProjectedWorkTime(params: ICommandGetProjectedWorkTime): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetProjectedWorkTime, number>("getProjectedWorkTime",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_PROJECTED_WORKTIME,
    (data) => { return data.getUint32(0, false); });
