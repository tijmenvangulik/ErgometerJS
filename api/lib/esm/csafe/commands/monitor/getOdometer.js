import { registerStandardShortGet } from "../../command_core.js";
registerStandardShortGet("getOdometer", 155 /* defs.SHORT_STATUS_CMDS.GETODOMETER_CMD */, (data) => { return { value: data.getUint32(0, true), unit: data.getUint8(4) }; });
//# sourceMappingURL=getOdometer.js.map