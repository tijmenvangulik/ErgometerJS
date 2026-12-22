import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getSplitDistance", 187 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLITDISTANCE */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getSplitDistance.js.map