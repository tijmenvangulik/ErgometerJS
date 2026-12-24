import { type ICommandParamsBase } from "../../command_core.js";
export interface IUserProfile {
    userNumber: number;
    weight: number;
    dobDay: number;
    dobMonth: number;
    dobYear: number;
    gender: number;
}
export interface ICommandGetUserProfile extends ICommandParamsBase {
    userNumber: number;
    onDataReceived: (value: IUserProfile) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The profile (weight, date of birth, gender) of a user, the counterpart of setUserProfile.
         *
         * Command: CSAFE_PM_GET_USER_PROFILE (0x55), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Sends: byte 0, user number.
         * Response: byte 0 user number, bytes 1-2 weight, byte 3 birth day, byte 4 birth month,
         * bytes 5-6 birth year, byte 7 gender (2 byte values most significant byte first).
         * The spec gives no unit for the weight and no values for the gender.
         */
        getUserProfile(params: ICommandGetUserProfile): IBuffer;
    }
}
