import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetLanguageType extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The language of the PM, the counterpart of setLanguageType.
         *
         * Command: CSAFE_PM_GET_LANGUAGETYPE (0x8C), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0, language type. The spec does not list the values.
         */
        getLanguageType(params: ICommandGetLanguageType): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetLanguageType, number>("getLanguageType",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_LANGUAGETYPE,
    (data) => { return data.getUint8(0); });
