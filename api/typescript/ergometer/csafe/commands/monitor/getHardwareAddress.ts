import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetHardwareAddressParams extends ICommandParamsBase {
    onDataReceived: (hwAddress: number[]) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The 4 byte hardware address of the PM, most significant byte first.
         * It is the unit serial number as stored in the manufacturing EEPROM.
         * It is needed as input for the usb authentication (setAuthenticationPassword).
         *
         * Command: CSAFE_PM_GET_HW_ADDRESS (0x82), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: bytes 0-3, hardware address (most significant byte first).
         */
        getHardwareAddress(params: ICommandGetHardwareAddressParams): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetHardwareAddressParams, number[]>("getHardwareAddress",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_HW_ADDRESS,
    (data) => { return [data.getUint8(0), data.getUint8(1), data.getUint8(2), data.getUint8(3)]; });
