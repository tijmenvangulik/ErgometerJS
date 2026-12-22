import * as defs from "../../typedefinitions.js";
import { readAscii, registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetUserIdString extends ICommandParamsBase {
    userNumber: number;
    onDataReceived: (value: string) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the user id string of a log card / internal user */
        getUserIdString(params: ICommandGetUserIdString): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetUserIdString, string>("getUserIdString",
    defs.PM_LONG_PULL_CFG_CMDS.PM_GET_USERIDSTRING,
    (data) => { return readAscii(data, 0, 10); },
    (params) => { return [params.userNumber]; });
