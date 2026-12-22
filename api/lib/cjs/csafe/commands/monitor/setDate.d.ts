import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandDateParams extends ICommandParamsBase {
    year: number;
    month: number;
    day: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setDate(params: ICommandDateParams): IBuffer;
    }
}
