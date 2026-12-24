import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { ErgmachineType } from "../../../typedefinitions.js";

export interface ICommandGetErgMachineType extends ICommandParamsBase {
    onDataReceived: (value: ErgmachineType) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The type of the machine (rower model, slides, dynamic, ski erg, bike erg ...).
         *
         * Command: CSAFE_PM_GET_ERGMACHINETYPE (0xED), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0, erg machine type (see ErgmachineType).
         */
        getErgMachineType(params: ICommandGetErgMachineType): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetErgMachineType, ErgmachineType>("getErgMachineType",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_ERGMACHINETYPE,
    (data) => { return data.getUint8(0); });
