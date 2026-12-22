import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandWorkDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getWorkDistance(params: ICommandWorkDistance): IBuffer;
    }
}
