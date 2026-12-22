import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetStrokeRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** stroke rate in strokes per minute */
        getStrokeRate(params: ICommandGetStrokeRate): IBuffer;
    }
}
