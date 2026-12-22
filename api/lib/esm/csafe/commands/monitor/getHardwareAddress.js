import { registerStandardProprietaryGetConfig } from "../../command_core.js";
registerStandardProprietaryGetConfig("getHardwareAddress", 130 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_HW_ADDRESS */, (data) => { return [data.getUint8(0), data.getUint8(1), data.getUint8(2), data.getUint8(3)]; });
//# sourceMappingURL=getHardwareAddress.js.map