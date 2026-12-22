import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getTotalAvgStrokeRate", 181 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_AVG_STROKERATE */, (data) => { return data.getUint8(0); });
//# sourceMappingURL=getTotalAvgStrokeRate.js.map