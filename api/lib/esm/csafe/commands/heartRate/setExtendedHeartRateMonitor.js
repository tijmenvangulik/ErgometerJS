import { registerStandardProprietarySetData, uint32ToBytesMSB } from "../../command_core.js";
registerStandardProprietarySetData("setExtendedHeartRateMonitor", 58 /* defs.PM_LONG_PUSH_DATA_CMDS.PM_SET_EXTENDED_HRM */, (params) => { return [params.manufacturerId, params.deviceType].concat(uint32ToBytesMSB(params.deviceNumber)); });
//# sourceMappingURL=setExtendedHeartRateMonitor.js.map