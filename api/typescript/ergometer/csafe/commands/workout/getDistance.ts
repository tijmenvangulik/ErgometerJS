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
        /**
         * The horizontal distance of the workout, with its unit.
         *
         * Command: CSAFE_GETHORIZONTAL_CMD (0xA1), public CSAFE short command.
         * Response: bytes 0-1 horizontal distance (least significant byte first), byte 2 units specifier.
         */
        getDistance(params : ICommandGetDistance) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetDistance,IDistance>("getDistance",
    defs.SHORT_DATA_CMDS.GETHORIZONTAL_CMD,
    (data : DataView)=>{return {value: data.getUint16(0,true),unit:data.getUint8(2)};});
