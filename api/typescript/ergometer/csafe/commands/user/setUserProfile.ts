import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetConfig, uint16ToBytesMSB, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandSetUserProfileParams extends ICommandParamsBase {
    userNumber: number;
    weight: number;
    dobDay: number;
    dobMonth: number;
    dobYear: number;
    gender: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the profile (weight, date of birth, gender) of a user.
         *
         * Command: CSAFE_PM_SET_USER_PROFILE (0x2A), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 user number, bytes 1-2 weight, byte 3 birth day, byte 4 birth month,
         * bytes 5-6 birth year, byte 7 gender (2 byte values most significant byte first).
         * The spec gives no unit for the weight and no values for the gender.
         * Response: none, only the status byte of the frame.
         */
        setUserProfile(params: ICommandSetUserProfileParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetUserProfileParams>("setUserProfile",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_USER_PROFILE,
    (params) => {
        return [params.userNumber]
            .concat(uint16ToBytesMSB(params.weight))
            .concat([params.dobDay, params.dobMonth])
            .concat(uint16ToBytesMSB(params.dobYear))
            .concat([params.gender]);
    });
