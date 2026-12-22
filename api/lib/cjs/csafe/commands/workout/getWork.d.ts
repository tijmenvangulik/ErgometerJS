import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetWork extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getWork(params: ICommandParamsBase): IBuffer;
    }
}
