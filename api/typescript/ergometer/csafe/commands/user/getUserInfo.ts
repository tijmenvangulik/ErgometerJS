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
        /**
         * The user information (weight, age, gender). On the PM the weight is fixed at 175 lbs;
         * age and gender are not supported.
         *
         * Command: CSAFE_GETUSERINFO_CMD (0xAB), public CSAFE short command.
         * Response: bytes 0-1 weight (least significant byte first), byte 2 units specifier,
         * byte 3 age, byte 4 gender.
         */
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
