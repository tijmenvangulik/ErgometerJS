import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandDragFactor extends ICommandParamsBase {
    onDataReceived: (state: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getDragFactor(params: ICommandDragFactor): IBuffer;
    }
}
