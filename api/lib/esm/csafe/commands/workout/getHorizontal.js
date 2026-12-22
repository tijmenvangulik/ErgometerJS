import { registerStandardShortGet } from "../../command_core.js";
registerStandardShortGet("getHorizontal", 161 /* defs.SHORT_DATA_CMDS.GETHORIZONTAL_CMD */, (data) => {
    var value = data.getUint16(0, true);
    return value;
});
//# sourceMappingURL=getHorizontal.js.map