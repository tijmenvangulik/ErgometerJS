import * as defs from "../../typedefinitions.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { Unit } from "../../../typedefinitions.js";

export interface IDistance {
    value : number
    unit: Unit;
}

export interface ICommandGetDistance  extends ICommandParamsBase {
    onDataReceived : (version :IDistance )=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getDistance(params : ICommandParamsBase) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetDistance,IDistance>("getDistance",
    defs.SHORT_DATA_CMDS.GETHORIZONTAL_CMD,
    (data : DataView)=>{return {value: data.getUint16(0,true),unit:data.getUint8(2)};});
