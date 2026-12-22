import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getStrokePower", 169 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKE_POWER */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getStrokePower.js.map