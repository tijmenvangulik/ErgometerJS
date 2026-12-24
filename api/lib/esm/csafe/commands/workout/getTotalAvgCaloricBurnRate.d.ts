import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetTotalAvgCaloricBurnRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Average caloric burn rate of the workout, in calories per hour.
         *
         * Command: CSAFE_PM_GET_TOTAL_AVG_CALORICBURNRATE (0xB1), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, total average cals/hr (most significant byte first).
         */
        getTotalAvgCaloricBurnRate(params: ICommandGetTotalAvgCaloricBurnRate): IBuffer;
    }
}
