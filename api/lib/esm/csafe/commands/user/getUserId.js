import { readAscii, registerStandardShortGet } from "../../command_core.js";
registerStandardShortGet("getUserId", 146 /* defs.SHORT_STATUS_CMDS.GETID_CMD */, (data) => { return readAscii(data, 0, data.byteLength); });
//# sourceMappingURL=getUserId.js.map