import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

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

registerStandardProprietaryGetConfig<ICommandGetUserProfile, IUserProfile>("getUserProfile",
    defs.PM_LONG_PULL_CFG_CMDS.PM_GET_USER_PROFILE,
    (data) => {
        return {
            userNumber: data.getUint8(0),
            weight: data.getUint16(1, false),
            dobDay: data.getUint8(3),
            dobMonth: data.getUint8(4),
            dobYear: data.getUint16(5, false),
            gender: data.getUint8(7)
        };
    },
    (params) => { return [params.userNumber]; });
