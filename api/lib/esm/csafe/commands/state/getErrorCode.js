import * as utils from "../../../utils.js";
import { registerStandardShortGet } from "../../command_core.js";
registerStandardShortGet("getErrorCode", 156 /* defs.SHORT_STATUS_CMDS.GETERRORCODE_CMD */, (data) => { return utils.getUint24(data, 0); });
//# sourceMappingURL=getErrorCode.js.map