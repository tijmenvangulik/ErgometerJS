import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardSet, type IBuffer, type ICommandSetStandardValue } from "../../command_core.js";
import type { Unit } from "../../../typedefinitions.js";

export interface ICommandDistanceParams extends ICommandSetStandardValue {
    unit: Unit;
}

declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the horizontal distance goal of a public CSAFE workout.
         * Limits: 100 m to 50,000 m (100,000 m on a PM5 BikeErg). The PM checks the limits when setProgram is sent with Programmed (0); if a value is out of range, the whole workout is rejected (status PrevReject).
         *
         * Command: CSAFE_SETHORIZONTAL_CMD (0x21), public CSAFE long command.
         * Sends: bytes 0-1 distance (least significant byte first), byte 2 units specifier
         * (for example 0x21 km).
         * Response: none, only the status byte of the frame.
         */
        setDistance(params: ICommandDistanceParams): IBuffer;
    }
}

registerStandardSet<ICommandDistanceParams>("setDistance",
    defs.LONG_DATA_CMDS.SETHORIZONTAL_CMD,
    (params) => { return [utils.getByte(params.value, 0),utils.getByte(params.value, 1), params.unit]; });
