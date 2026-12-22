import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandSetExtendedHeartRateMonitorParams extends ICommandParamsBase {
    manufacturerId: number;
    deviceType: number;
    deviceNumber: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** pair a heart rate belt with the monitor */
        setExtendedHeartRateMonitor(params: ICommandSetExtendedHeartRateMonitorParams): IBuffer;
    }
}
