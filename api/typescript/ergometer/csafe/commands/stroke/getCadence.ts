import * as defs from "../../typedefinitions.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetCadence  extends ICommandParamsBase {
    onDataReceived : (value :number )=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getCadence(params : ICommandParamsBase) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetCadence,number>("getCadence",
    defs.SHORT_DATA_CMDS.GETCADENCE_CMD,
    (data : DataView)=>{return data.getUint16(0,true)});
