import { readAscii, registerStandardShortGet } from "../../command_core.js";
registerStandardShortGet("getSerialNumber", 148 /* defs.SHORT_STATUS_CMDS.GETSERIAL_CMD */, (data) => { return readAscii(data, 0, 9); });
//# sourceMappingURL=getSerialNumber.js.map