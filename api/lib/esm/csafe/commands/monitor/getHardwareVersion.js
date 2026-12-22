import { readAscii, registerStandardProprietaryGetConfig } from "../../command_core.js";
registerStandardProprietaryGetConfig("getHardwareVersion", 129 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_HW_VERSION */, (data) => { return readAscii(data, 0, 16); });
//# sourceMappingURL=getHardwareVersion.js.map