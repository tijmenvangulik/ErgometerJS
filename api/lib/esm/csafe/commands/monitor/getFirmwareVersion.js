import { readAscii, registerStandardProprietaryGetConfig } from "../../command_core.js";
registerStandardProprietaryGetConfig("getFirmwareVersion", 128 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_FW_VERSION */, (data) => { return readAscii(data, 0, 16); });
//# sourceMappingURL=getFirmwareVersion.js.map