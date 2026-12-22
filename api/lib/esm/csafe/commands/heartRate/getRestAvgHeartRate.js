import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getRestAvgHeartRate", 184 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_REST_AVG_HEARTRATE */, (data) => { return data.getUint8(0); });
//# sourceMappingURL=getRestAvgHeartRate.js.map