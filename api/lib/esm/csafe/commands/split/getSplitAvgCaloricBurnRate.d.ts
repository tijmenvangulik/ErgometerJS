import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetSplitAvgCaloricBurnRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Average caloric burn rate of the current split, in calories per hour.
         *
         * Command: CSAFE_PM_GET_SPLIT_AVG_CALORICBURNRATE (0xAD), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, split average cals/hr (most significant byte first).
         */
        getSplitAvgCaloricBurnRate(params: ICommandGetSplitAvgCaloricBurnRate): IBuffer;
    }
}
