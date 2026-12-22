import { type ICommandParamsBase } from "../../command_core.js";
import type { RowingState } from "../../../typedefinitions.js";
export interface ICommandGetRowingState extends ICommandParamsBase {
    onDataReceived: (value: RowingState) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** is the user rowing (active) or not (inactive) */
        getRowingState(params: ICommandGetRowingState): IBuffer;
    }
}
