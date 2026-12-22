import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig } from "../../command_core.js";
registerStandardProprietarySetConfig("setTargetCaloriesPerHour", 22 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_TARGETCALSPERHR */, (params) => { return [utils.getByte(params.value, 1), utils.getByte(params.value, 0)]; });
//# sourceMappingURL=setTargetCaloriesPerHour.js.map