import { registerStandardProprietarySetConfig, uint32ToBytesMSB } from "../../command_core.js";
registerStandardProprietarySetConfig("setUserIdNumber", 41 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_USER_ID */, (params) => { return [params.userNumber].concat(uint32ToBytesMSB(params.userId)); });
//# sourceMappingURL=setUserIdNumber.js.map