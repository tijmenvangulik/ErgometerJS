import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardSet, type IBuffer, type ICommandSetStandardValue } from "../../command_core.js";
import type { Unit } from "../../../typedefinitions.js";

export interface ICommandPowerParams extends ICommandSetStandardValue {
    unit: Unit;
}

declare module "../../command_core.js" {
    interface IBuffer {
        setPower(params: ICommandPowerParams): IBuffer;
    }
}

registerStandardSet<ICommandPowerParams>("setPower",
    defs.LONG_DATA_CMDS.SETPOWER_CMD,
    (params) => { return [utils.getByte(params.value, 0), utils.getByte(params.value, 1), params.unit]; });
