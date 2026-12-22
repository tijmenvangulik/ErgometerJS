import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig } from "../../command_core.js";
registerStandardProprietarySetConfig("setRestDuration", 4 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_RESTDURATION */, (params) => { return [utils.getByte(params.value, 1), utils.getByte(params.value, 0)]; });
//# sourceMappingURL=setRestDuration.js.map