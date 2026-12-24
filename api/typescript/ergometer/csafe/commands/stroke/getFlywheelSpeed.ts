import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetFlywheelSpeed extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The flywheel speed, in rpm.
         *
         * Command: CSAFE_PM_GET_FLYWHEELSPEED (0xEC), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: bytes 0-1, flywheel speed in rpm (most significant byte first).
         */
        getFlywheelSpeed(params: ICommandGetFlywheelSpeed): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetFlywheelSpeed, number>("getFlywheelSpeed",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_FLYWHEELSPEED,
    (data) => { return data.getUint16(0, false); });
