import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getStrokeRateState", 192 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKERATESTATE */, (data) => { return data.getUint8(0); });
//# sourceMappingURL=getStrokeRateState.js.map