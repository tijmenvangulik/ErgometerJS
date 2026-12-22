import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandsetTargetAverageWattParams extends ICommandParamsBase {
    value: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setTargetAverageWatt(params: ICommandsetTargetAverageWattParams): IBuffer;
    }
}
