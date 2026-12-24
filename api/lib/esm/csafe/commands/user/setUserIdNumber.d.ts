import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandSetUserIdNumberParams extends ICommandParamsBase {
    userNumber: number;
    userId: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the numeric user id of a user.
         *
         * Command: CSAFE_PM_SET_USER_ID (0x29), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 user number, bytes 1-4 user id (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setUserIdNumber(params: ICommandSetUserIdNumberParams): IBuffer;
    }
}
