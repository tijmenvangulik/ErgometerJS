import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetProjectedWorkDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Projected work distance.
         *
         * Command: CSAFE_PM_GET_PROJECTED_WORKDISTANCE (0xA5), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, projected work distance (most significant byte first).
         * The spec gives no unit; on a PM5 it is meters.
         */
        getProjectedWorkDistance(params: ICommandGetProjectedWorkDistance): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetProjectedWorkDistance, number>("getProjectedWorkDistance",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_PROJECTED_WORKDISTANCE,
    (data) => { return data.getUint32(0, false); });
