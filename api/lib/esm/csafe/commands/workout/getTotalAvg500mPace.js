import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getTotalAvg500mPace", 175 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_AVG_500MPACE */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getTotalAvg500mPace.js.map