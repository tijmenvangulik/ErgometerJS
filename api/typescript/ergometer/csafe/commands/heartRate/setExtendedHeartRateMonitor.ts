import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetData, uint32ToBytesMSB, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandSetExtendedHeartRateMonitorParams extends ICommandParamsBase {
    manufacturerId: number;
    deviceType: number;
    deviceNumber: number;   //4 byte belt id
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Pair a known heart rate belt with the PM, so the user does not have to pair it in the menus.
         * Use the values of getExtendedHeartRateMonitor that the app saved earlier.
         *
         * Command: CSAFE_PM_SET_EXTENDED_HRM (0x3A), C2 proprietary, sent in the CSAFE_SETPMDATA_CMD (0x77) wrapper.
         * Sends: byte 0 manufacturer id, byte 1 device type, bytes 2-5 belt id (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setExtendedHeartRateMonitor(params: ICommandSetExtendedHeartRateMonitorParams): IBuffer;
    }
}

registerStandardProprietarySetData<ICommandSetExtendedHeartRateMonitorParams>("setExtendedHeartRateMonitor",
    defs.PM_LONG_PUSH_DATA_CMDS.PM_SET_EXTENDED_HRM,
    (params) => { return [params.manufacturerId, params.deviceType].concat(uint32ToBytesMSB(params.deviceNumber)); });
