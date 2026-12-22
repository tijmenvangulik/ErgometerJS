import * as defs from "../../typedefinitions.js";
import { readAscii, registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetHardwareVersion extends ICommandParamsBase {
    onDataReceived: (value: string) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the hardware version of the monitor as text */
        getHardwareVersion(params: ICommandGetHardwareVersion): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetHardwareVersion, string>("getHardwareVersion",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_HW_VERSION,
    (data) => { return readAscii(data, 0, 16); });
