import { type ICommandSetStandardValue } from "../../command_core.js";
import type { Unit } from "../../../typedefinitions.js";
export interface ICommandPowerParams extends ICommandSetStandardValue {
    unit: Unit;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setPower(params: ICommandPowerParams): IBuffer;
    }
}
