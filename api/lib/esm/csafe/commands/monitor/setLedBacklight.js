import { registerStandardProprietarySetData } from "../../command_core.js";
registerStandardProprietarySetData("setLedBacklight", 59 /* defs.PM_LONG_PUSH_DATA_CMDS.PM_SET_LEDBACKLIGHT */, (params) => {
    var intensity = Number(params.intensity);
    if (!isFinite(intensity))
        intensity = params.enabled ? 100 : 0;
    return [params.enabled ? 1 : 0, Math.max(0, Math.min(100, Math.round(intensity)))];
});
//# sourceMappingURL=setLedBacklight.js.map