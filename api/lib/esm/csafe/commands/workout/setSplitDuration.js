import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig } from "../../command_core.js";
registerStandardProprietarySetConfig("setSplitDuration", 5 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_SPLITDURATION */, (params) => { return [params.durationType, utils.getByte(params.value, 3), utils.getByte(params.value, 2), utils.getByte(params.value, 1), utils.getByte(params.value, 0)]; });
//# sourceMappingURL=setSplitDuration.js.map