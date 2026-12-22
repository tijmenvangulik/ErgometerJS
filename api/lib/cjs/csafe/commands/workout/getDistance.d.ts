import { type ICommandParamsBase } from "../../command_core.js";
import type { Unit } from "../../../typedefinitions.js";
export interface IDistance {
    value: number;
    unit: Unit;
}
export interface ICommandGetDistance extends ICommandParamsBase {
    onDataReceived: (version: IDistance) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getDistance(params: ICommandParamsBase): IBuffer;
    }
}
