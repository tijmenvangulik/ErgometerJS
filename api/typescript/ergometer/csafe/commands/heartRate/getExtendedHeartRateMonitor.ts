import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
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

registerStandardProprietaryGetConfig<ICommandGetExtendedHeartRateMonitor, IHeartRateMonitorInfo>("getExtendedHeartRateMonitor",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_EXTENDED_HRM,
    (data) => { return { status: data.getUint8(0), manufacturerId: data.getUint8(1), deviceType: data.getUint8(2), deviceNumber: data.getUint32(3, false) }; });
