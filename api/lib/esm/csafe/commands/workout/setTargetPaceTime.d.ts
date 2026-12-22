import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandSetTargetPaceTimeParams extends ICommandParamsBase {
    value: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setTargetPaceTime(params: ICommandSetTargetPaceTimeParams): IBuffer;
    }
}
