import { registerStandardProprietaryGetConfig } from "../../command_core.js";
registerStandardProprietaryGetConfig("getBatteryLevelPercent", 151 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_BATTERYLEVELPERCENT */, (data) => { return data.getUint8(0); });
//# sourceMappingURL=getBatteryLevelPercent.js.map