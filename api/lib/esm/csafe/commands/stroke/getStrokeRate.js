import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getStrokeRate", 179 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKERATE */, (data) => { return data.getUint8(0); });
//# sourceMappingURL=getStrokeRate.js.map