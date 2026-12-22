import { registerStandardProprietaryGetConfig } from "../../command_core.js";
registerStandardProprietaryGetConfig("getUserIdNumber", 84 /* defs.PM_LONG_PULL_CFG_CMDS.PM_GET_USER_ID */, (data) => { return { userNumber: data.getUint8(0), userId: data.getUint32(1, false) }; }, (params) => { return [params.userNumber]; });
//# sourceMappingURL=getUserIdNumber.js.map