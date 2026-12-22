import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetTotalRestDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** total rest distance in meters */
        getTotalRestDistance(params: ICommandGetTotalRestDistance): IBuffer;
    }
}
