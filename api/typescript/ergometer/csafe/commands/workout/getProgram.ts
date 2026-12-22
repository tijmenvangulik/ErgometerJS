import * as defs from "../../typedefinitions.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { Program } from "../../../typedefinitions.js";

export interface ICommandGetProgram  extends ICommandParamsBase {
    onDataReceived : (value : Program)=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the programmed or pre-stored workout number */
        getProgram(params : ICommandGetProgram) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetProgram,Program>("getProgram",
    defs.SHORT_DATA_CMDS.GETPROGRAM_CMD,
    (data : DataView)=>{return data.getUint8(0)});
