import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getTargetPaceTime", 190 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TARGETPACETIME */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getTargetPaceTime.js.map