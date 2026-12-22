import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetBatteryLevelPercent extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the battery level in percent */
        getBatteryLevelPercent(params: ICommandGetBatteryLevelPercent): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetBatteryLevelPercent, number>("getBatteryLevelPercent",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_BATTERYLEVELPERCENT,
    (data) => { return data.getUint8(0); });
