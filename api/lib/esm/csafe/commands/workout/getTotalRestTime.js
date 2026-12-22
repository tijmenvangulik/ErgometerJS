import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getTotalRestTime", 162 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TOTAL_RESTTIME */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getTotalRestTime.js.map