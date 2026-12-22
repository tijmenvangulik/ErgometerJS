import { registerStandardProprietaryGetConfig } from "../../command_core.js";
registerStandardProprietaryGetConfig("getLanguageType", 140 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_LANGUAGETYPE */, (data) => { return data.getUint8(0); });
//# sourceMappingURL=getLanguageType.js.map