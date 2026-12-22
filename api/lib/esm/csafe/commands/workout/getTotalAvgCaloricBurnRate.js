import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getTotalAvgCaloricBurnRate", 177 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_AVG_CALORICBURNRATE */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getTotalAvgCaloricBurnRate.js.map