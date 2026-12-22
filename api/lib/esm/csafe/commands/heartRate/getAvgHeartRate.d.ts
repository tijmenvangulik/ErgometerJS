import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetAvgHeartRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average heart rate in beats per minute */
        getAvgHeartRate(params: ICommandGetAvgHeartRate): IBuffer;
    }
}
