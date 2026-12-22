import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandSetLedBacklightParams extends ICommandParamsBase {
    enabled: boolean;
    intensity?: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setLedBacklight(params: ICommandSetLedBacklightParams): IBuffer;
    }
}
