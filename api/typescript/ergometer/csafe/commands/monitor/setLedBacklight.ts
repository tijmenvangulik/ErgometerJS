import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandSetLedBacklightParams extends ICommandParamsBase {
    enabled: boolean;
    intensity?: number;  //0 - 100 %, default 100 when enabled
}
declare module "../../command_core.js" {
    interface IBuffer {
        setLedBacklight(params: ICommandSetLedBacklightParams): IBuffer;
    }
}

registerStandardProprietarySetData<ICommandSetLedBacklightParams>("setLedBacklight",
    defs.PM_LONG_PUSH_DATA_CMDS.PM_SET_LEDBACKLIGHT,
    (params) => {
        var intensity = Number(params.intensity);
        if (!isFinite(intensity)) intensity = params.enabled ? 100 : 0;
        return [params.enabled ? 1 : 0, Math.max(0, Math.min(100, Math.round(intensity)))]; });
