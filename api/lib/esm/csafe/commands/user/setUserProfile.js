import { registerStandardProprietarySetConfig, uint16ToBytesMSB } from "../../command_core.js";
registerStandardProprietarySetConfig("setUserProfile", 42 /* defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_USER_PROFILE */, (params) => {
    return [params.userNumber]
        .concat(uint16ToBytesMSB(params.weight))
        .concat([params.dobDay, params.dobMonth])
        .concat(uint16ToBytesMSB(params.dobYear))
        .concat([params.gender]);
});
//# sourceMappingURL=setUserProfile.js.map