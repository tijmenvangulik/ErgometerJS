import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandssTargetCaloriesPerHourParams extends ICommandParamsBase {
    value: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setTargetCaloriesPerHour(params: ICommandssTargetCaloriesPerHourParams): IBuffer;
    }
}
