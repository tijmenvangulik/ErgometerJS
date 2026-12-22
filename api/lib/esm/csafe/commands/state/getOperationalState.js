import { registerStandardProprietaryGetConfig } from "../../command_core.js";
registerStandardProprietaryGetConfig("getOperationalState", 143 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_OPERATIONALSTATE */, (data) => { return data.getUint8(0); });
//# sourceMappingURL=getOperationalState.js.map