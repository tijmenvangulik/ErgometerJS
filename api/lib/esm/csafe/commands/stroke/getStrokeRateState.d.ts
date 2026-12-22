import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetStrokeRateState extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the stroke rate state */
        getStrokeRateState(params: ICommandGetStrokeRateState): IBuffer;
    }
}
