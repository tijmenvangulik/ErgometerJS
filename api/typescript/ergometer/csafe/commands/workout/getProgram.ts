import * as defs from "../../typedefinitions.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { Program } from "../../../typedefinitions.js";

export interface ICommandGetProgram  extends ICommandParamsBase {
    onDataReceived : (value : Program)=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The programmed or pre-stored workout number, the counterpart of setProgram.
         *
         * Command: CSAFE_GETPROGRAM_CMD (0xA4), public CSAFE short command.
         * Response: byte 0: 0 programmed, 1-5 standard list, 6-10 custom list, 11-15 favorites.
         */
        getProgram(params : ICommandGetProgram) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetProgram,Program>("getProgram",
    defs.SHORT_DATA_CMDS.GETPROGRAM_CMD,
    (data : DataView)=>{return data.getUint8(0)});
