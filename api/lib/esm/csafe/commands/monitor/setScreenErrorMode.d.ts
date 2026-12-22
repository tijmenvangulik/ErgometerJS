import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandSetScreenErrorModeParams extends ICommandParamsBase {
    enabled: boolean;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** enable or disable the display of error screens on the monitor */
        setScreenErrorMode(params: ICommandSetScreenErrorModeParams): IBuffer;
    }
}
