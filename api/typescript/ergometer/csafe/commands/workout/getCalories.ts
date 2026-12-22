import * as defs from "../../typedefinitions.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetCalories  extends ICommandParamsBase {
    onDataReceived : (value :number )=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getCalories(params : ICommandParamsBase) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetCalories,number>("getCalories",
    defs.SHORT_DATA_CMDS.GETCALORIES_CMD,
    (data : DataView)=>{
        var value=data.getUint16(0,true);
        return value});
