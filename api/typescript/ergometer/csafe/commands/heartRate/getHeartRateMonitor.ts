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
        /**
         * The ant heart rate monitor (belt) paired with the PM, with a 2 byte device number.
         * See getExtendedHeartRateMonitor for the 4 byte version.
         *
         * Command: CSAFE_PM_GET_HRM (0x84), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0 channel status (0 inactive, 1 discovery, 2 paired). When paired:
         * byte 1 manufacturer id, byte 2 device type, bytes 3-4 device number (most significant byte first);
         * otherwise bytes 1-4 are 0.
         */
        getHeartRateMonitor(params: ICommandGetHeartRateMonitor): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetHeartRateMonitor, IHeartRateMonitorInfo>("getHeartRateMonitor",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_HRM,
    (data) => { return { status: data.getUint8(0), manufacturerId: data.getUint8(1), deviceType: data.getUint8(2), deviceNumber: data.getUint16(3, false) }; });
