import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getRestDistance", 166 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_RESTDISTANCE */, (data) => { return data.getUint16(0, false); });
//# sourceMappingURL=getRestDistance.js.map