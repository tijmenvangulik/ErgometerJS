import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetProjectedWorkTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Projected work time.
         *
         * Command: CSAFE_PM_GET_PROJECTED_WORKTIME (0xA1), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, projected work time (most significant byte first).
         * The spec gives no unit; on a PM5 it is 0.01 seconds.
         */
        getProjectedWorkTime(params: ICommandGetProjectedWorkTime): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetProjectedWorkTime, number>("getProjectedWorkTime",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_PROJECTED_WORKTIME,
    (data) => { return data.getUint32(0, false); });
