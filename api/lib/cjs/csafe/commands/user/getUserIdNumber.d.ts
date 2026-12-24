import { type ICommandParamsBase } from "../../command_core.js";
export interface IUserIdNumber {
    userNumber: number;
    userId: number;
}
export interface ICommandGetUserIdNumber extends ICommandParamsBase {
    userNumber: number;
    onDataReceived: (value: IUserIdNumber) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The numeric user id of a user, the counterpart of setUserIdNumber.
         *
         * Command: CSAFE_PM_GET_USER_ID (0x54), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Sends: byte 0, user number.
         * Response: byte 0 user number, bytes 1-4 user id (most significant byte first).
         */
        getUserIdNumber(params: ICommandGetUserIdNumber): IBuffer;
    }
}
