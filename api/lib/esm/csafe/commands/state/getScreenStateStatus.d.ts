import { type ICommandParamsBase } from "../../command_core.js";
import type { ScreenType, ScreenValue } from "../../../typedefinitions.js";
export interface IScreenStateStatus {
    screenType: ScreenType;
    screenValue: ScreenValue;
    status: number;
}
export interface ICommandGetScreenStateStatus extends ICommandParamsBase {
    onDataReceived: (value: IScreenStateStatus) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the state of the last screen state command (setScreenState) */
        getScreenStateStatus(params: ICommandGetScreenStateStatus): IBuffer;
    }
}
