import { registerStandardShortGet } from "../../command_core.js";
registerStandardShortGet("getPace", 166 /* defs.SHORT_DATA_CMDS.GETPACE_CMD */, (data) => { return data.getUint16(0, true); });
//# sourceMappingURL=getPace.js.map