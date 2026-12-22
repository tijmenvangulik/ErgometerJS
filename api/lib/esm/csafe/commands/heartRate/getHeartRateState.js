import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getHeartRateState", 195 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_HEARTRATESTATE */, (data) => { return data.getUint8(0); });
//# sourceMappingURL=getHeartRateState.js.map