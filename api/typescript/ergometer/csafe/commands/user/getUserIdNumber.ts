import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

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

registerStandardProprietaryGetConfig<ICommandGetUserIdNumber, IUserIdNumber>("getUserIdNumber",
    defs.PM_LONG_PULL_CFG_CMDS.PM_GET_USER_ID,
    (data) => { return { userNumber: data.getUint8(0), userId: data.getUint32(1, false) }; },
    (params) => { return [params.userNumber]; });
