import { type ICommandSetStandardValue } from "../../command_core.js";
import type { Unit } from "../../../typedefinitions.js";
export interface ICommandDistanceParams extends ICommandSetStandardValue {
    unit: Unit;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setDistance(params: ICommandDistanceParams): IBuffer;
    }
}
