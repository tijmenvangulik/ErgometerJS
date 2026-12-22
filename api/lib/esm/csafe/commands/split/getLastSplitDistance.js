import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getLastSplitDistance", 188 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_LASTSPLITDISTANCE */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getLastSplitDistance.js.map