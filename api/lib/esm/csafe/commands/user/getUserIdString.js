import { readAscii, registerStandardProprietaryGetConfig } from "../../command_core.js";
registerStandardProprietaryGetConfig("getUserIdString", 82 /* defs.PM_LONG_PULL_CFG_CMDS.PM_GET_USERIDSTRING */, (data) => { return readAscii(data, 0, 10); }, (params) => { return [params.userNumber]; });
//# sourceMappingURL=getUserIdString.js.map