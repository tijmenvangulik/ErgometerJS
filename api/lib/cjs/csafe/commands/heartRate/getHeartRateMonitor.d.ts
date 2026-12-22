import { type ICommandParamsBase } from "../../command_core.js";
export interface IHeartRateMonitorInfo {
    status: number;
    manufacturerId: number;
    deviceType: number;
    deviceNumber: number;
}
export interface ICommandGetHeartRateMonitor extends ICommandParamsBase {
    onDataReceived: (value: IHeartRateMonitorInfo) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the ant heart rate monitor which is paired with the monitor (2 byte device number) */
        getHeartRateMonitor(params: ICommandGetHeartRateMonitor): IBuffer;
    }
}
