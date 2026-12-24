import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { IntervalType } from "../../../typedefinitions.js";

export interface ICommandsIntervalTypeParams extends ICommandParamsBase {
   value: IntervalType;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the type of the interval that is being programmed (variable interval workouts).
         *
         * Command: CSAFE_PM_SET_INTERVALTYPE (0x17), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0: 0 time, 1 distance, 2 rest, 3 time with undefined rest,
         * 4 distance with undefined rest, 5 undefined rest, 6 calorie, 7 calorie with undefined rest,
         * 8 watt-minute, 9 watt-minute with undefined rest.
         * Response: none, only the status byte of the frame.
         */
        setIntervalType(params: ICommandsIntervalTypeParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandsIntervalTypeParams>("setIntervalType",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_INTERVALTYPE,
    (params) => { return [params.value]; });
