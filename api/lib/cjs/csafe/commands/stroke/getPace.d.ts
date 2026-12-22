import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetPace extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getPace(params: ICommandParamsBase): IBuffer;
    }
}
