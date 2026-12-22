import { registerStandardShortGet } from "../../command_core.js";
registerStandardShortGet("getUnits", 147 /* defs.SHORT_STATUS_CMDS.GETUNITS_CMD */, (data) => { return data.getUint8(0); });
//# sourceMappingURL=getUnits.js.map