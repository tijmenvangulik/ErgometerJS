import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetErrorCode extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getErrorCode(params: ICommandGetErrorCode): IBuffer;
    }
}
