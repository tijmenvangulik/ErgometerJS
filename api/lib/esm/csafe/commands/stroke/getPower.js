import { registerStandardShortGet } from "../../command_core.js";
registerStandardShortGet("getPower", 180 /* defs.SHORT_DATA_CMDS.GETPOWER_CMD */, (data) => { return data.getUint16(0, true); });
//# sourceMappingURL=getPower.js.map