import { registerStandardShortGet } from "../../command_core.js";
registerStandardShortGet("getUserInfo", 171 /* defs.SHORT_DATA_CMDS.GETUSERINFO_CMD */, (data) => {
    return {
        weight: data.getUint16(0, true),
        weightUnit: data.getUint8(2),
        age: data.getUint8(3),
        gender: data.getUint8(4)
    };
});
//# sourceMappingURL=getUserInfo.js.map