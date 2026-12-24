import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandsetRestDurationParams extends ICommandParamsBase {
    value: number;//when the value is a time it is in seconds
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the rest time of a (fixed or variable) interval workout, in seconds.
         *
         * Command: CSAFE_PM_SET_RESTDURATION (0x04), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: bytes 0-1, rest duration (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setRestDuration(params: ICommandsetRestDurationParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandsetRestDurationParams>("setRestDuration",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_RESTDURATION,
    (params) => { return [utils.getByte(params.value, 1),utils.getByte(params.value, 0)]; });
