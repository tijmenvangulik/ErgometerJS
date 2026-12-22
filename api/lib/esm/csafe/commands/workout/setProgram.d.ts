import { type ICommandParamsBase } from "../../command_core.js";
import type { Program } from "../../../typedefinitions.js";
export interface ICommandProgramParams extends ICommandParamsBase {
    value: Program;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setProgram(params: ICommandProgramParams): IBuffer;
    }
}
