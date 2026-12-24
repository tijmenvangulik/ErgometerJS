import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetWorkOther extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The work other value (calories or watt minutes for those workout types).
         *
         * Command: CSAFE_PM_GET_WORKOTHER (0xE9), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: bytes 0-3, work other (most significant byte first). The spec does not describe it.
         */
        getWorkOther(params: ICommandGetWorkOther): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetWorkOther, number>("getWorkOther",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_WORKOTHER,
    (data) => { return data.getUint32(0, false); });
