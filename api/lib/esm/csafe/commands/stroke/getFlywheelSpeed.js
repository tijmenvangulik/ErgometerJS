import { registerStandardProprietaryGetConfig } from "../../command_core.js";
registerStandardProprietaryGetConfig("getFlywheelSpeed", 236 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_FLYWHEELSPEED */, (data) => { return data.getUint16(0, false); });
//# sourceMappingURL=getFlywheelSpeed.js.map