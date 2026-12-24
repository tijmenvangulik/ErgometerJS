import { type ICommandParamsBase } from "../../command_core.js";
import type { Unit } from "../../../typedefinitions.js";
export interface IUserInfo {
    weight: number;
    weightUnit: Unit;
    age: number;
    gender: number;
}
export interface ICommandGetUserInfo extends ICommandParamsBase {
    onDataReceived: (value: IUserInfo) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The user information (weight, age, gender). On the PM the weight is fixed at 175 lbs;
         * age and gender are not supported.
         *
         * Command: CSAFE_GETUSERINFO_CMD (0xAB), public CSAFE short command.
         * Response: bytes 0-1 weight (least significant byte first), byte 2 units specifier,
         * byte 3 age, byte 4 gender.
         */
        getUserInfo(params: ICommandGetUserInfo): IBuffer;
    }
}
