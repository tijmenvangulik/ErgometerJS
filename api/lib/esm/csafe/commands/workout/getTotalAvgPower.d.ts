import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetTotalAvgPower extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average power of the workout in watts */
        getTotalAvgPower(params: ICommandGetTotalAvgPower): IBuffer;
    }
}
