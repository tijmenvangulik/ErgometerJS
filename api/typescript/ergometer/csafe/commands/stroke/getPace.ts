import * as defs from "../../typedefinitions.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetPace  extends ICommandParamsBase {
    onDataReceived : (value :number )=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The pace of the last stroke.
         *
         * Command: CSAFE_GETPACE_CMD (0xA6), public CSAFE short command.
         * Response: bytes 0-1 stroke pace (least significant byte first), byte 2 units specifier
         * (not passed on). The spec gives no unit.
         */
        getPace(params : ICommandGetPace) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetPace,number>("getPace",
    defs.SHORT_DATA_CMDS.GETPACE_CMD,
    (data : DataView)=>{return data.getUint16(0,true)});
