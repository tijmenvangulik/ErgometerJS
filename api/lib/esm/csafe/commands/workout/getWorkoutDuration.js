import { registerStandardProprietaryGetConfig } from "../../command_core.js";
registerStandardProprietaryGetConfig("getWorkoutDuration", 232 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_WORKOUTDURATION */, (data) => { return { durationType: data.getUint8(0), value: data.getUint32(1, false) }; });
//# sourceMappingURL=getWorkoutDuration.js.map