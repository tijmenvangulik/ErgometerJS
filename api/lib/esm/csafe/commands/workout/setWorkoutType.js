import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig } from "../../command_core.js";
registerStandardProprietarySetConfig("setWorkoutType", 1 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_WORKOUTTYPE */, (params) => { return [utils.getByte(params.value, 0)]; });
//# sourceMappingURL=setWorkoutType.js.map