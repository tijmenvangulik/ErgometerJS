import * as defs from "../../typedefinitions.js";
import { readAscii, registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetFirmwareVersion extends ICommandParamsBase {
    onDataReceived: (value: string) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the firmware version of the monitor as text */
        getFirmwareVersion(params: ICommandGetFirmwareVersion): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetFirmwareVersion, string>("getFirmwareVersion",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_FW_VERSION,
    (data) => { return readAscii(data, 0, 16); });
