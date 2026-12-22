import { registerStandardShortGet } from "../../command_core.js";
//public short command (hours, minutes, seconds). Not in the SETUSERCFG1 wrapper: there 0xA0 is PM_GET_WORKTIME
registerStandardShortGet("getWork", 160 /* defs.SHORT_DATA_CMDS.GETTWORK_CMD */, data => {
    var result = data.getUint8(0) * 60 * 60 +
        data.getUint8(1) * 60 +
        data.getUint8(2);
    return result * 1000;
});
//# sourceMappingURL=getWork.js.map