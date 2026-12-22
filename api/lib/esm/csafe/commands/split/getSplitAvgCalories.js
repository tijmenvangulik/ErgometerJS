import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getSplitAvgCalories", 174 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLIT_AVG_CALORIES */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getSplitAvgCalories.js.map