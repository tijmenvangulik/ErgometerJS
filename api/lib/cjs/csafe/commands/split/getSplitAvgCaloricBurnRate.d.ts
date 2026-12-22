import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetSplitAvgCaloricBurnRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average caloric burn rate of the current split in calories per hour */
        getSplitAvgCaloricBurnRate(params: ICommandGetSplitAvgCaloricBurnRate): IBuffer;
    }
}
