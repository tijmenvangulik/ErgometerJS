import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandTimeParams extends ICommandParamsBase {
    hour: number;
    minute: number;
    second: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setTime(params: ICommandTimeParams): IBuffer;
    }
}
