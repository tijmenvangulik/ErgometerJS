import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig } from "../../command_core.js";
registerStandardProprietarySetConfig("setWorkoutDuration", 3 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_WORKOUTDURATION */, (params) => { return [params.durationType, utils.getByte(params.value, 3), utils.getByte(params.value, 2), utils.getByte(params.value, 1), utils.getByte(params.value, 0)]; });
//# sourceMappingURL=setWorkoutDuration.js.map