import { type ICommandParamsBase } from "../../command_core.js";
import type { StrokeState } from "../../../typedefinitions.js";
export interface ICommandStrokeState extends ICommandParamsBase {
    onDataReceived: (state: StrokeState) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getStrokeState(params: ICommandStrokeState): IBuffer;
    }
}
