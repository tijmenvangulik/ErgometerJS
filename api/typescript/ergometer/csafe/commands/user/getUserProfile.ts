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
        /** the profile (weight, date of birth, gender) of a user */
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
