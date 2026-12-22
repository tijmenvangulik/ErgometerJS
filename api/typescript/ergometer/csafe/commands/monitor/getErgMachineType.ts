import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { ErgmachineType } from "../../../typedefinitions.js";

export interface ICommandGetErgMachineType extends ICommandParamsBase {
    onDataReceived: (value: ErgmachineType) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the type of the machine (rower model, ski erg, bike erg ...) */
        getErgMachineType(params: ICommandGetErgMachineType): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetErgMachineType, ErgmachineType>("getErgMachineType",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_ERGMACHINETYPE,
    (data) => { return data.getUint8(0); });
