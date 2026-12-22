import { registerStandardShortGet } from "../../command_core.js";
registerStandardShortGet("getCadence", 167 /* defs.SHORT_DATA_CMDS.GETCADENCE_CMD */, (data) => { return data.getUint16(0, true); });
//# sourceMappingURL=getCadence.js.map