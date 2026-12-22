import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getSplitTime", 185 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLITTIME */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getSplitTime.js.map