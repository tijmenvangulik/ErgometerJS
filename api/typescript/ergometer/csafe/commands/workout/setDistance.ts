import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardSet, type IBuffer, type ICommandSetStandardValue } from "../../command_core.js";
import type { Unit } from "../../../typedefinitions.js";

export interface ICommandDistanceParams extends ICommandSetStandardValue {
    unit: Unit;
}

declare module "../../command_core.js" {
    interface IBuffer {
        setDistance(params: ICommandDistanceParams): IBuffer;
    }
}

registerStandardSet<ICommandDistanceParams>("setDistance",
    defs.LONG_DATA_CMDS.SETHORIZONTAL_CMD,
    (params) => { return [utils.getByte(params.value, 0),utils.getByte(params.value, 1), params.unit]; });
