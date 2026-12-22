import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetCalories extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getCalories(params: ICommandParamsBase): IBuffer;
    }
}
