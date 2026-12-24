import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetTotalAvgCalories extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Average calories of the workout.
         *
         * Command: CSAFE_PM_GET_TOTAL_AVG_CALORIES (0xB2), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, total average calories (most significant byte first).
         */
        getTotalAvgCalories(params: ICommandGetTotalAvgCalories): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetTotalAvgCalories, number>("getTotalAvgCalories",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_AVG_CALORIES,
    (data) => { return data.getUint32(0, false); });
