import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getSplitAvgPower", 172 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLIT_AVG_POWER */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getSplitAvgPower.js.map