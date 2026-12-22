import * as utils from "../../../utils.js";
import { registerStandardSet } from "../../command_core.js";
registerStandardSet("setDistance", 33 /* defs.LONG_DATA_CMDS.SETHORIZONTAL_CMD */, (params) => { return [utils.getByte(params.value, 0), utils.getByte(params.value, 1), params.unit]; });
//# sourceMappingURL=setDistance.js.map