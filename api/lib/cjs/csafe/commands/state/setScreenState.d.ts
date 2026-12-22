import { type ICommandParamsBase } from "../../command_core.js";
import type { ScreenType, ScreenValue, ScreenValueCsafe } from "../../../typedefinitions.js";
export interface ICommandSetScreenStateParams extends ICommandParamsBase {
    screenType: ScreenType;
    /** ScreenValue for screen type Workout, ScreenValueCsafe for screen type Csave */
    value: ScreenValue | ScreenValueCsafe;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setScreenState(params: ICommandSetScreenStateParams): IBuffer;
    }
}
