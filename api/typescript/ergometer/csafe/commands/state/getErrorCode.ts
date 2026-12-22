import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetErrorCode  extends ICommandParamsBase {
    onDataReceived : (value : number)=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getErrorCode(params : ICommandGetErrorCode) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetErrorCode,number>("getErrorCode",
    defs.SHORT_STATUS_CMDS.GETERRORCODE_CMD,
    (data : DataView)=>{return utils.getUint24(data,0)});
