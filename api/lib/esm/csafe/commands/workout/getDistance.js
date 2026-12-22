import { registerStandardShortGet } from "../../command_core.js";
registerStandardShortGet("getDistance", 161 /* defs.SHORT_DATA_CMDS.GETHORIZONTAL_CMD */, (data) => { return { value: data.getUint16(0, true), unit: data.getUint8(2) }; });
//# sourceMappingURL=getDistance.js.map