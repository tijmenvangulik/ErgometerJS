import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getSplitAvg500mPace", 171 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLIT_AVG_500MPACE */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getSplitAvg500mPace.js.map