import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandSetTargetPaceTimeParams extends ICommandParamsBase {
 value: number; //in 0.01 seconds
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the target pace time, in 0.01 seconds (1:40 is 10000).
         *
         * Command: CSAFE_PM_SET_TARGETPACETIME (0x06), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: bytes 0-3, pace time (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setTargetPaceTime(params: ICommandSetTargetPaceTimeParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetTargetPaceTimeParams>("setTargetPaceTime",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_TARGETPACETIME,
    (params) => { return [utils.getByte(params.value, 3),utils.getByte(params.value, 2),utils.getByte(params.value, 1),utils.getByte(params.value, 0)]; });

    //
