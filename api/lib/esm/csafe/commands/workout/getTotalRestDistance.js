import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getTotalRestDistance", 167 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_RESTDISTANCE */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getTotalRestDistance.js.map