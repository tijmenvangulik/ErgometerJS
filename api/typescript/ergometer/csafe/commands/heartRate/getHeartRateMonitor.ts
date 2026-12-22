import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface IHeartRateMonitorInfo {
    status: number;          //0 inactive, 1 discovery, 2 paired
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

registerStandardProprietaryGetConfig<ICommandGetHeartRateMonitor, IHeartRateMonitorInfo>("getHeartRateMonitor",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_HRM,
    (data) => { return { status: data.getUint8(0), manufacturerId: data.getUint8(1), deviceType: data.getUint8(2), deviceNumber: data.getUint16(3, false) }; });
