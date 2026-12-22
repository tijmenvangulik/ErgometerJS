import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandWorkTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getWorkTime(params: ICommandWorkTime): IBuffer;
    }
}
