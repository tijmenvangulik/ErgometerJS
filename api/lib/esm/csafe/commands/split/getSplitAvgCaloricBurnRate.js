import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getSplitAvgCaloricBurnRate", 173 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLIT_AVG_CALORICBURNRATE */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getSplitAvgCaloricBurnRate.js.map