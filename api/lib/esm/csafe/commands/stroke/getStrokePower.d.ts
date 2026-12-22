import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetStrokePower extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** power of the last stroke in watts */
        getStrokePower(params: ICommandGetStrokePower): IBuffer;
    }
}
