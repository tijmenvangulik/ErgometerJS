import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandsetRestDurationParams extends ICommandParamsBase {
    value: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setRestDuration(params: ICommandsetRestDurationParams): IBuffer;
    }
}
