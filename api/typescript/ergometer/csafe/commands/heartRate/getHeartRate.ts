import * as defs from "../../typedefinitions.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandHeartRate  extends ICommandParamsBase {
    onDataReceived : (value :number )=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getHeartRate(params : ICommandParamsBase) : IBuffer;
    }
}

registerStandardShortGet<ICommandHeartRate,number>("getHeartRate",
    defs.SHORT_DATA_CMDS.GETHRCUR_CMD,
    (data : DataView)=>{
        var value=data.getUint8(0);
        return value});
