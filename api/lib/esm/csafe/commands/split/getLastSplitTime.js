import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getLastSplitTime", 186 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_LASTSPLITTIME */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getLastSplitTime.js.map