import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getLastRestDistance", 189 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_LASTRESTDISTANCE */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getLastRestDistance.js.map