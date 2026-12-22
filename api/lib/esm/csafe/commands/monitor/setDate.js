import * as utils from "../../../utils.js";
import { registerStandardSet } from "../../command_core.js";
registerStandardSet("setDate", 18 /* defs.LONG_CFG_CMDS.SETDATE_CMD */, (params) => { return [utils.getByte(params.year, 0), params.month, params.day]; });
//# sourceMappingURL=setDate.js.map