import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandSetScreenErrorModeParams extends ICommandParamsBase {
    enabled: boolean;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Enable or disable the display of error screens on the PM.
         *
         * Command: CSAFE_PM_SET_SCREENERRORMODE (0x27), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 mode (0 disable, 1 enable).
         * Response: none, only the status byte of the frame.
         */
        setScreenErrorMode(params: ICommandSetScreenErrorModeParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetScreenErrorModeParams>("setScreenErrorMode",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_SCREENERRORMODE,
    (params) => { return [params.enabled ? 1 : 0]; });
