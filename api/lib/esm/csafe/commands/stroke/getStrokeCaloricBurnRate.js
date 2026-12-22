import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getStrokeCaloricBurnRate", 170 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKE_CALORICBURNRATE */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getStrokeCaloricBurnRate.js.map