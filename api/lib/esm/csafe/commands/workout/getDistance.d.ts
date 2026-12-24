import { type ICommandParamsBase } from "../../command_core.js";
import type { Unit } from "../../../typedefinitions.js";
export interface IDistance {
    value: number;
    unit: Unit;
}
export interface ICommandGetDistance extends ICommandParamsBase {
    onDataReceived: (version: IDistance) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The horizontal distance of the workout, with its unit.
         *
         * Command: CSAFE_GETHORIZONTAL_CMD (0xA1), public CSAFE short command.
         * Response: bytes 0-1 horizontal distance (least significant byte first), byte 2 units specifier.
         */
        getDistance(params: ICommandGetDistance): IBuffer;
    }
}
