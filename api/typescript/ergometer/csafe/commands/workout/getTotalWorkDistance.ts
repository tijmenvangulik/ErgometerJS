import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetTotalWorkDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Total work distance of the workout.
         *
         * Command: CSAFE_PM_GET_TOTAL_WORKDISTANCE (0xA4), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, total work distance (most significant byte first).
         * The spec gives no unit; on a PM5 it is meters.
         */
        getTotalWorkDistance(params: ICommandGetTotalWorkDistance): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetTotalWorkDistance, number>("getTotalWorkDistance",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_WORKDISTANCE,
    (data) => { return data.getUint32(0, false); });
