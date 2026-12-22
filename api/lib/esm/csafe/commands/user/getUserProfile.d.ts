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
        /** the profile (weight, date of birth, gender) of a user */
        getUserProfile(params: ICommandGetUserProfile): IBuffer;
    }
}
