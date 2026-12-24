import * as defs from "../../typedefinitions.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { IDistance } from "../workout/getDistance.js";

export interface ICommandGetOdometer  extends ICommandParamsBase {
    onDataReceived : (value : IDistance)=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The total distance the machine has done during its life time.
         *
         * Command: CSAFE_GETODOMETER_CMD (0x9B), public CSAFE short command.
         * Response: bytes 0-3 distance (least significant byte first), byte 4 units specifier.
         */
        getOdometer(params : ICommandGetOdometer) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetOdometer,IDistance>("getOdometer",
    defs.SHORT_STATUS_CMDS.GETODOMETER_CMD,
    (data : DataView)=>{return {value: data.getUint32(0,true),unit:data.getUint8(4)}});
