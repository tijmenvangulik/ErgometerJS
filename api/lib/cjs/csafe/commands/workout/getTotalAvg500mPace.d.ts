import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetTotalAvg500mPace extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average pace per 500m of the workout in 0.01 seconds */
        getTotalAvg500mPace(params: ICommandGetTotalAvg500mPace): IBuffer;
    }
}
