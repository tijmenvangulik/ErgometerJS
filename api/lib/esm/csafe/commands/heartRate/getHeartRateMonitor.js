import { registerStandardProprietaryGetConfig } from "../../command_core.js";
registerStandardProprietaryGetConfig("getHeartRateMonitor", 132 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_HRM */, (data) => { return { status: data.getUint8(0), manufacturerId: data.getUint8(1), deviceType: data.getUint8(2), deviceNumber: data.getUint16(3, false) }; });
//# sourceMappingURL=getHeartRateMonitor.js.map