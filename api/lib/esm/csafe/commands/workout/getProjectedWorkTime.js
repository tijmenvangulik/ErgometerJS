import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getProjectedWorkTime", 161 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_PROJECTED_WORKTIME */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getProjectedWorkTime.js.map