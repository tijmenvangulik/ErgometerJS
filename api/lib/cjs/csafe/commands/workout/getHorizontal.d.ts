import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetHorizontal extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getHorizontal(params: ICommandParamsBase): IBuffer;
    }
}
