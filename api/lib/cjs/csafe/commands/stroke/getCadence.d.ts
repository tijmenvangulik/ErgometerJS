import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetCadence extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getCadence(params: ICommandParamsBase): IBuffer;
    }
}
