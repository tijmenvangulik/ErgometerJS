import { type ICommandParamsBase } from "../../command_core.js";
import type { Unit } from "../../../typedefinitions.js";
export interface ICommandGetUnits extends ICommandParamsBase {
    onDataReceived: (value: Unit) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getUnits(params: ICommandGetUnits): IBuffer;
    }
}
