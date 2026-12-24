import * as defs from "../../typedefinitions.js";
import { readAscii, registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetFirmwareVersion extends ICommandParamsBase {
    onDataReceived: (value: string) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The firmware version of the PM, as text.
         *
         * Command: CSAFE_PM_GET_FW_VERSION (0x80), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: 16 bytes firmware exe version, most significant byte first.
         */
        getFirmwareVersion(params: ICommandGetFirmwareVersion): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetFirmwareVersion, string>("getFirmwareVersion",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_FW_VERSION,
    (data) => { return readAscii(data, 0, 16); });
