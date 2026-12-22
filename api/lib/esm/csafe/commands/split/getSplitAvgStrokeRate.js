import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getSplitAvgStrokeRate", 180 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLIT_AVG_STROKERATE */, (data) => { return data.getUint8(0); });
//# sourceMappingURL=getSplitAvgStrokeRate.js.map