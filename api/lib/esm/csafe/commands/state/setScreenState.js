import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig } from "../../command_core.js";
registerStandardProprietarySetConfig("setScreenState", 19 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_SCREENSTATE */, (params) => { return [utils.getByte(params.screenType, 0), utils.getByte(params.value, 0)]; });
//# sourceMappingURL=setScreenState.js.map