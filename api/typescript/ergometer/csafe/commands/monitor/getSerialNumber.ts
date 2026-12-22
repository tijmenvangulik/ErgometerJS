import * as defs from "../../typedefinitions.js";
import { readAscii, registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetSerialNumber  extends ICommandParamsBase {
    onDataReceived : (value : string)=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the 9 digit serial number of the monitor */
        getSerialNumber(params : ICommandGetSerialNumber) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetSerialNumber,string>("getSerialNumber",
    defs.SHORT_STATUS_CMDS.GETSERIAL_CMD,
    (data : DataView)=>{return readAscii(data,0,9)});
