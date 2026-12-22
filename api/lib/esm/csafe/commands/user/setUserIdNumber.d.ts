import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandSetUserIdNumberParams extends ICommandParamsBase {
    userNumber: number;
    userId: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setUserIdNumber(params: ICommandSetUserIdNumberParams): IBuffer;
    }
}
