import * as utils from "../../../utils.js";
import { registerStandardSet } from "../../command_core.js";
registerStandardSet("setPower", 52 /* defs.LONG_DATA_CMDS.SETPOWER_CMD */, (params) => { return [utils.getByte(params.value, 0), utils.getByte(params.value, 1), params.unit]; });
//# sourceMappingURL=setPower.js.map