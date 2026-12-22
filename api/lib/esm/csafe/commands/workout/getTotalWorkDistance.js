import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getTotalWorkDistance", 164 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_WORKDISTANCE */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getTotalWorkDistance.js.map