import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetTotalAvgCaloricBurnRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average caloric burn rate of the workout in calories per hour */
        getTotalAvgCaloricBurnRate(params: ICommandGetTotalAvgCaloricBurnRate): IBuffer;
    }
}
