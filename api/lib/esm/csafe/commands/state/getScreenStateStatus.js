import { registerStandardProprietaryGetConfig } from "../../command_core.js";
registerStandardProprietaryGetConfig("getScreenStateStatus", 134 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_SCREENSTATESTATUS */, (data) => { return { screenType: data.getUint8(0), screenValue: data.getUint8(1), status: data.getUint8(2) }; });
//# sourceMappingURL=getScreenStateStatus.js.map