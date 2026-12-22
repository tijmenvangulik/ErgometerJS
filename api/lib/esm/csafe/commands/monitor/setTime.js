import { registerStandardSet } from "../../command_core.js";
registerStandardSet("setTime", 17 /* defs.LONG_CFG_CMDS.SETTIME_CMD */, (params) => { return [params.hour, params.minute, params.second]; });
//# sourceMappingURL=setTime.js.map