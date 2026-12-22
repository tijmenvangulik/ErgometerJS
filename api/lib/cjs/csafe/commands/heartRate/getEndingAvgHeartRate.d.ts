import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetEndingAvgHeartRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average heart rate of the current split/interval */
        getEndingAvgHeartRate(params: ICommandGetEndingAvgHeartRate): IBuffer;
    }
}
