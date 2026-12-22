import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetFlywheelSpeed extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the flywheel speed in rpm */
        getFlywheelSpeed(params: ICommandGetFlywheelSpeed): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetFlywheelSpeed, number>("getFlywheelSpeed",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_FLYWHEELSPEED,
    (data) => { return data.getUint16(0, false); });
