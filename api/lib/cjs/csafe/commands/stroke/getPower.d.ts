import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetPower extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getPower(params: ICommandParamsBase): IBuffer;
    }
}
