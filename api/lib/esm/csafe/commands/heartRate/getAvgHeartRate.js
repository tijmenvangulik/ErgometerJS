import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getAvgHeartRate", 182 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_AVG_HEARTRATE */, (data) => { return data.getUint8(0); });
//# sourceMappingURL=getAvgHeartRate.js.map