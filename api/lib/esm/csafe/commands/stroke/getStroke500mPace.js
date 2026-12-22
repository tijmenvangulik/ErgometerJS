import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getStroke500mPace", 168 /* defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKE_500MPACE */, (data) => { return data.getUint32(0, false); });
//# sourceMappingURL=getStroke500mPace.js.map