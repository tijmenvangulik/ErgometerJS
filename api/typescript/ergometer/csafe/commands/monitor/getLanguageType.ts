import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetLanguageType extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the language of the monitor */
        getLanguageType(params: ICommandGetLanguageType): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetLanguageType, number>("getLanguageType",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_LANGUAGETYPE,
    (data) => { return data.getUint8(0); });
