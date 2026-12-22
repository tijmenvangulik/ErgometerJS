import { registerStandardSet } from "../../command_core.js";
registerStandardSet("setWork", 32 /* defs.LONG_DATA_CMDS.SETTWORK_CMD */, (params) => { return [params.hour, params.minute, params.second]; });
//# sourceMappingURL=setWork.js.map