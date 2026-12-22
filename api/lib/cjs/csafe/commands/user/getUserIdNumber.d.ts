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
        /** the numeric user id of a user, the counterpart of setUserIdNumber */
        getUserIdNumber(params: ICommandGetUserIdNumber): IBuffer;
    }
}
