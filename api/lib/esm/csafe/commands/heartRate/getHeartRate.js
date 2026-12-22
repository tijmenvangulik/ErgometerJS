import { registerStandardShortGet } from "../../command_core.js";
registerStandardShortGet("getHeartRate", 176 /* defs.SHORT_DATA_CMDS.GETHRCUR_CMD */, (data) => {
    var value = data.getUint8(0);
    return value;
});
//# sourceMappingURL=getHeartRate.js.map