import { registerStandardProprietarySetConfig } from "../../command_core.js";
registerStandardProprietarySetConfig("setConfigureWorkout", 20 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_CONFIGURE_WORKOUT */, (params) => { return [params.programmingMode ? 1 : 0]; });
//# sourceMappingURL=setConfigureWorkout.js.map