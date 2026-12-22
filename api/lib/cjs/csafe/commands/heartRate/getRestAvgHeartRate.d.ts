import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetRestAvgHeartRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average heart rate of the rest interval */
        getRestAvgHeartRate(params: ICommandGetRestAvgHeartRate): IBuffer;
    }
}
