import { type ICommandParamsBase } from "../../command_core.js";
import type { IHeartRateMonitorInfo } from "./getHeartRateMonitor.js";
export interface ICommandGetExtendedHeartRateMonitor extends ICommandParamsBase {
    onDataReceived: (value: IHeartRateMonitorInfo) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The heart rate monitor (belt) paired with the PM, with a 4 byte device number (ant and bluetooth).
         * The counterpart of setExtendedHeartRateMonitor; getHeartRateMonitor is the 2 byte version.
         *
         * Command: CSAFE_PM_GET_EXTENDED_HRM (0xEA), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0 channel status, byte 1 manufacturer id, byte 2 device type,
         * bytes 3-6 device number (most significant byte first).
         */
        getExtendedHeartRateMonitor(params: ICommandGetExtendedHeartRateMonitor): IBuffer;
    }
}
