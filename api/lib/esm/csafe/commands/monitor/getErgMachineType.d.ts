import { type ICommandParamsBase } from "../../command_core.js";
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
