import { type ICommandParamsBase } from "../../command_core.js";
import type { Program } from "../../../typedefinitions.js";
export interface ICommandGetProgram extends ICommandParamsBase {
    onDataReceived: (value: Program) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the programmed or pre-stored workout number */
        getProgram(params: ICommandGetProgram): IBuffer;
    }
}
