import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getTotalAvgCalories", 178 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_AVG_CALORIES */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getTotalAvgCalories.js.map