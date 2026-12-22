import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { ScreenType, ScreenValue, ScreenValueCsafe } from "../../../typedefinitions.js";

export interface ICommandSetScreenStateParams extends ICommandParamsBase {
    screenType: ScreenType,
    /** ScreenValue for screen type Workout, ScreenValueCsafe for screen type Csave */
    value: ScreenValue | ScreenValueCsafe
}
declare module "../../command_core.js" {
    interface IBuffer {
        //works on usb and blue tooth
        setScreenState(params: ICommandSetScreenStateParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetScreenStateParams>("setScreenState",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_SCREENSTATE,
    (params) => { return [utils.getByte(params.screenType, 0),utils.getByte(params.value, 0)]; });
