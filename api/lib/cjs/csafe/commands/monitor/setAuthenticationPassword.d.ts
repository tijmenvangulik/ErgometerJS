import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandSetAuthenticationPasswordParams extends ICommandParamsBase {
    hwAddress: number[];
    password: number[];
    onDataReceived?: (result: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Authenticate the host to the PM, so the full proprietary CSAFE command set becomes
         * available over usb (and rs485). Bluetooth does not require this.
         * The 8 byte password is the authenticating information that must be obtained from Concept2.
         *
         * Command: CSAFE_PM_SET_AUTHENPASSWORD (0x1A), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: bytes 0-3 hardware address (see getHardwareAddress), bytes 4-11 password,
         * both most significant byte first.
         * Response: byte 0, result. The spec does not list the result values.
         */
        setAuthenticationPassword(params: ICommandSetAuthenticationPasswordParams): IBuffer;
    }
}
