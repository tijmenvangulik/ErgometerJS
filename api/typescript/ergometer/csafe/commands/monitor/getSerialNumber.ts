import * as defs from "../../typedefinitions.js";
import { readAscii, registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetSerialNumber  extends ICommandParamsBase {
    onDataReceived : (value : string)=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The 9 digit serial number of the PM.
         *
         * Command: CSAFE_GETSERIAL_CMD (0x94), public CSAFE short command.
         * Response: 9 ascii digits, most significant digit first.
         */
        getSerialNumber(params : ICommandGetSerialNumber) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetSerialNumber,string>("getSerialNumber",
    defs.SHORT_STATUS_CMDS.GETSERIAL_CMD,
    (data : DataView)=>{return readAscii(data,0,9)});
