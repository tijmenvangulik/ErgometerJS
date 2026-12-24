import * as defs from "../../typedefinitions.js";
import { readAscii, registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetUserId  extends ICommandParamsBase {
    onDataReceived : (value : string)=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The user id, as ascii digits.
         *
         * Command: CSAFE_GETID_CMD (0x92), public CSAFE short command.
         * Response: one ascii digit per byte, most significant first. The number of digits
         * is the id digits setting (2-5, default 5); the default id is 00000.
         */
        getUserId(params : ICommandGetUserId) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetUserId,string>("getUserId",
    defs.SHORT_STATUS_CMDS.GETID_CMD,
    (data : DataView)=>{return readAscii(data,0,data.byteLength)});
