import * as defs from "../../typedefinitions.js";
import { readAscii, registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetUserIdString extends ICommandParamsBase {
    userNumber: number;
    onDataReceived: (value: string) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The user id string of a user (log card or internal user), as text.
         *
         * Command: CSAFE_PM_GET_USERIDSTRING (0x52), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Sends: byte 0, user number.
         * Response: bytes 0-9, user id (most significant byte first).
         */
        getUserIdString(params: ICommandGetUserIdString): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetUserIdString, string>("getUserIdString",
    defs.PM_LONG_PULL_CFG_CMDS.PM_GET_USERIDSTRING,
    (data) => { return readAscii(data, 0, 10); },
    (params) => { return [params.userNumber]; });
