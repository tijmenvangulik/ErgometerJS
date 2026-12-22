import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig } from "../../command_core.js";
registerStandardProprietarySetConfig("setTargetPaceTime", 6 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_TARGETPACETIME */, (params) => { return [utils.getByte(params.value, 3), utils.getByte(params.value, 2), utils.getByte(params.value, 1), utils.getByte(params.value, 0)]; });
//
//# sourceMappingURL=setTargetPaceTime.js.map