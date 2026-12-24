import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetErrorCode  extends ICommandParamsBase {
    onDataReceived : (value : number)=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The error code of the PM (the error codes are listed in appendix D of the spec).
         *
         * Command: CSAFE_GETERRORCODE_CMD (0x9C), public CSAFE short command.
         * Response: bytes 0-2, error code (least significant byte first).
         */
        getErrorCode(params : ICommandGetErrorCode) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetErrorCode,number>("getErrorCode",
    defs.SHORT_STATUS_CMDS.GETERRORCODE_CMD,
    (data : DataView)=>{return utils.getUint24(data,0)});
