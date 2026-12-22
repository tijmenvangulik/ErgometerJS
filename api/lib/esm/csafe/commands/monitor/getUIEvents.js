import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getUIEvents", 109 /* defs.PM_LONG_PULL_DATA_CMDS.PM_GET_UI_EVENTS */, (data) => { return data.getUint16(0, false); }, (params) => { return [0]; });
//# sourceMappingURL=getUIEvents.js.map