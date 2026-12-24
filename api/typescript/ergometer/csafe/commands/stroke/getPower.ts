import * as defs from "../../typedefinitions.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetPower  extends ICommandParamsBase {
    onDataReceived : (value :number )=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The power of the last stroke, in watts.
         *
         * Command: CSAFE_GETPOWER_CMD (0xB4), public CSAFE short command.
         * Response: bytes 0-1 stroke watts (least significant byte first), byte 2 units specifier
         * (not passed on).
         */
        getPower(params : ICommandGetPower) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetPower,number>("getPower",
    defs.SHORT_DATA_CMDS.GETPOWER_CMD,
    (data : DataView)=>{return data.getUint16(0,true)});
