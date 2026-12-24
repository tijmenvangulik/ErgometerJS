import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetTotalAvgPower extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Average power of the workout, in watts.
         *
         * Command: CSAFE_PM_GET_TOTAL_AVG_POWER (0xB0), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, total average watts (most significant byte first).
         */
        getTotalAvgPower(params: ICommandGetTotalAvgPower): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetTotalAvgPower, number>("getTotalAvgPower",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_AVG_POWER,
    (data) => { return data.getUint32(0, false); });
