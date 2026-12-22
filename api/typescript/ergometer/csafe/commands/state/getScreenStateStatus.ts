import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { ScreenType, ScreenValue } from "../../../typedefinitions.js";

export interface IScreenStateStatus {
    screenType: ScreenType;
    screenValue: ScreenValue;
    status: number;   //0 inactive, 1 pending, 2 in progress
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

registerStandardProprietaryGetConfig<ICommandGetScreenStateStatus, IScreenStateStatus>("getScreenStateStatus",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_SCREENSTATESTATUS,
    (data) => { return { screenType: data.getUint8(0), screenValue: data.getUint8(1), status: data.getUint8(2) }; });
