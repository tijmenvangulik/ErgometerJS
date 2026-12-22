import { registerStandardProprietaryGetConfig } from "../../command_core.js";
registerStandardProprietaryGetConfig("getDateTime", 133 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_DATETIME */, (data) => {
    //the pm uses a 12 hour clock: hours 1-12 and a meridiem byte (0 AM, 1 PM)
    var hours = data.getUint8(0) % 12 + (data.getUint8(2) ? 12 : 0);
    return new Date(data.getUint16(5, false), data.getUint8(3) - 1, data.getUint8(4), hours, data.getUint8(1));
});
//# sourceMappingURL=getDateTime.js.map