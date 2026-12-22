import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardSet, type IBuffer, type ICommandSetStandardValue } from "../../command_core.js";

declare module "../../command_core.js" {
    interface IBuffer {
        setTotalCalories(params: ICommandSetStandardValue): IBuffer;
    }
}

registerStandardSet<ICommandSetStandardValue>("setTotalCalories",
    defs.LONG_DATA_CMDS.SETCALORIES_CMD,
    (params) => { return [utils.getByte(params.value, 0), utils.getByte(params.value, 1)]; });
