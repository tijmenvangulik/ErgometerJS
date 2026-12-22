import * as defs from "../../typedefinitions.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { Unit } from "../../../typedefinitions.js";

export interface ICommandGetUnits  extends ICommandParamsBase {
    onDataReceived : (value : Unit)=>void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getUnits(params : ICommandGetUnits) : IBuffer;
    }
}

registerStandardShortGet<ICommandGetUnits,Unit>("getUnits",
    defs.SHORT_STATUS_CMDS.GETUNITS_CMD,
    (data : DataView)=>{return data.getUint8(0)});
