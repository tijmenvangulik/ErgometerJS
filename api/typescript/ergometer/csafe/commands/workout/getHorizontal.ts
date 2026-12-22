import * as defs from "../../typedefinitions.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetHorizontal  extends ICommandParamsBase {
    onDataReceived : (value :number )=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getHorizontal(params : ICommandParamsBase) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetHorizontal,number>("getHorizontal",
    defs.SHORT_DATA_CMDS.GETHORIZONTAL_CMD,
    (data : DataView)=>{
        var value=data.getUint16(0,true);
        return value});
