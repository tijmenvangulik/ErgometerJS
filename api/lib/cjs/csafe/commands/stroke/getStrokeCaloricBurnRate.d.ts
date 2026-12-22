import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetStrokeCaloricBurnRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** caloric burn rate of the last stroke in calories per hour */
        getStrokeCaloricBurnRate(params: ICommandGetStrokeCaloricBurnRate): IBuffer;
    }
}
