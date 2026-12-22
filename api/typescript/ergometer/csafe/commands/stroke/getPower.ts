import * as defs from "../../typedefinitions.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetPower  extends ICommandParamsBase {
    onDataReceived : (value :number )=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getPower(params : ICommandParamsBase) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetPower,number>("getPower",
    defs.SHORT_DATA_CMDS.GETPOWER_CMD,
    (data : DataView)=>{return data.getUint16(0,true)});
