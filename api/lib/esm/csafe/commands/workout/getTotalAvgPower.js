import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getTotalAvgPower", 176 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_AVG_POWER */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getTotalAvgPower.js.map