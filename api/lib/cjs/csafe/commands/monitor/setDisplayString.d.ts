import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandSetDisplayStringParams extends ICommandParamsBase {
    value: string;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** show a text on the display of the monitor (max 32 characters, bluetooth max 13)
         * experimental: the PM5 accepts the command but does not show the text yet, also not after
         * setScreenState({screenType:ScreenType.Csave, value:ScreenValueCsafe.Custom}) */
        setDisplayString(params: ICommandSetDisplayStringParams): IBuffer;
    }
}
