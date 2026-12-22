import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandSetStandardValue } from "../../command_core.js";

declare module "../../command_core.js" {
    interface IBuffer {
        setLanguageType(params: ICommandSetStandardValue): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetStandardValue>("setLanguageType",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_LANGUAGETYPE,
    (params) => { return [params.value]; });
