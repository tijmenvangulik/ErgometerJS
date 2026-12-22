import { type ICommandParamsBase } from "../../command_core.js";
import type { IHeartRateMonitorInfo } from "./getHeartRateMonitor.js";
export interface ICommandGetExtendedHeartRateMonitor extends ICommandParamsBase {
    onDataReceived: (value: IHeartRateMonitorInfo) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the heart rate monitor which is paired with the monitor (4 byte device number, ant and bluetooth) */
        getExtendedHeartRateMonitor(params: ICommandGetExtendedHeartRateMonitor): IBuffer;
    }
}
