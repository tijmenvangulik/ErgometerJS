import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetRestDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** rest distance in meters */
        getRestDistance(params: ICommandGetRestDistance): IBuffer;
    }
}
