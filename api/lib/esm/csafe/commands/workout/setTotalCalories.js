import * as utils from "../../../utils.js";
import { registerStandardSet } from "../../command_core.js";
registerStandardSet("setTotalCalories", 35 /* defs.LONG_DATA_CMDS.SETCALORIES_CMD */, (params) => { return [utils.getByte(params.value, 0), utils.getByte(params.value, 1)]; });
//# sourceMappingURL=setTotalCalories.js.map