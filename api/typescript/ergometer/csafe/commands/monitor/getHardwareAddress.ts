import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetHardwareAddressParams extends ICommandParamsBase {
    onDataReceived: (hwAddress: number[]) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        //read the 4 byte hardware address of the PM (most significant byte first).
        //this is needed as input for the usb authentication (setAuthenticationPassword)
        getHardwareAddress(params: ICommandGetHardwareAddressParams): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetHardwareAddressParams, number[]>("getHardwareAddress",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_HW_ADDRESS,
    (data) => { return [data.getUint8(0), data.getUint8(1), data.getUint8(2), data.getUint8(3)]; });
