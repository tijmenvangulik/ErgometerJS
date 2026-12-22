import * as utils from "../../../utils.js";
import { registerStandardSet } from "../../command_core.js";
registerStandardSet("setProgram", 36 /* defs.LONG_DATA_CMDS.SETPROGRAM_CMD */, (params) => { return [utils.getByte(params.value, 0), 0]; });
//# sourceMappingURL=setProgram.js.map