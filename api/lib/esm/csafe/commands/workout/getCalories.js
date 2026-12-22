import { registerStandardShortGet } from "../../command_core.js";
registerStandardShortGet("getCalories", 163 /* defs.SHORT_DATA_CMDS.GETCALORIES_CMD */, (data) => {
    var value = data.getUint16(0, true);
    return value;
});
//# sourceMappingURL=getCalories.js.map