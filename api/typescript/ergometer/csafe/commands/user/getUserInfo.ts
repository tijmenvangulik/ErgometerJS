import * as defs from "../../typedefinitions.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { Unit } from "../../../typedefinitions.js";

export interface IUserInfo {
    weight : number;
    weightUnit : Unit;
    age : number;
    gender : number;
}
export interface ICommandGetUserInfo  extends ICommandParamsBase {
    onDataReceived : (value : IUserInfo)=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getUserInfo(params : ICommandGetUserInfo) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetUserInfo,IUserInfo>("getUserInfo",
    defs.SHORT_DATA_CMDS.GETUSERINFO_CMD,
    (data : DataView)=>{return {
        weight: data.getUint16(0,true),
        weightUnit: data.getUint8(2),
        age: data.getUint8(3),
        gender: data.getUint8(4)
    }});
