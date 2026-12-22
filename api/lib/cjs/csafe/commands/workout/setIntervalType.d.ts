import { type ICommandParamsBase } from "../../command_core.js";
import type { IntervalType } from "../../../typedefinitions.js";
export interface ICommandsIntervalTypeParams extends ICommandParamsBase {
    value: IntervalType;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setIntervalType(params: ICommandsIntervalTypeParams): IBuffer;
    }
}
