import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardSet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandDateParams extends ICommandParamsBase {
    year: number;
    month: number;
    day: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the date of the PM.
         *
         * Command: CSAFE_SETDATE_CMD (0x12), public CSAFE long command.
         * Sends: byte 0 year, byte 1 month, byte 2 day. The spec does not say how the year is coded
         * in one byte; this command sends the lowest byte of year.
         * Response: none, only the status byte of the frame.
         */
        setDate(params: ICommandDateParams): IBuffer;
    }
}

registerStandardSet<ICommandDateParams>("setDate",
    defs.LONG_CFG_CMDS.SETDATE_CMD,
    (params) => { return [utils.getByte(params.year, 0), params.month, params.day]; });
