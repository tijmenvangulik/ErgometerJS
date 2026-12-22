import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetBatteryLevelPercent extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the battery level in percent */
        getBatteryLevelPercent(params: ICommandGetBatteryLevelPercent): IBuffer;
    }
}
