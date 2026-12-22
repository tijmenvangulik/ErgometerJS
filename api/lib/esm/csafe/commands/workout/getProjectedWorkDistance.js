import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getProjectedWorkDistance", 165 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_PROJECTED_WORKDISTANCE */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getProjectedWorkDistance.js.map