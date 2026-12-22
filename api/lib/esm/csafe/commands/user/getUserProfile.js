import { registerStandardProprietaryGetConfig } from "../../command_core.js";
registerStandardProprietaryGetConfig("getUserProfile", 85 /* defs.PM_LONG_PULL_CFG_CMDS.PM_GET_USER_PROFILE */, (data) => {
    return {
        userNumber: data.getUint8(0),
        weight: data.getUint16(1, false),
        dobDay: data.getUint8(3),
        dobMonth: data.getUint8(4),
        dobYear: data.getUint16(5, false),
        gender: data.getUint8(7)
    };
}, (params) => { return [params.userNumber]; });
//# sourceMappingURL=getUserProfile.js.map