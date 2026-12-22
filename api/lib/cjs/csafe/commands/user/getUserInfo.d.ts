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
        getUserInfo(params: ICommandGetUserInfo): IBuffer;
    }
}
