import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getEndingAvgHeartRate", 183 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_ENDING_AVG_HEARTRATE */, (data) => { return data.getUint8(0); });
//# sourceMappingURL=getEndingAvgHeartRate.js.map