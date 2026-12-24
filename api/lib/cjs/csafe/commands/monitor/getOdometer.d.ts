import { type ICommandParamsBase } from "../../command_core.js";
import type { IDistance } from "../workout/getDistance.js";
export interface ICommandGetOdometer extends ICommandParamsBase {
    onDataReceived: (value: IDistance) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The total distance the machine has done during its life time.
         *
         * Command: CSAFE_GETODOMETER_CMD (0x9B), public CSAFE short command.
         * Response: bytes 0-3 distance (least significant byte first), byte 4 units specifier.
         */
        getOdometer(params: ICommandGetOdometer): IBuffer;
    }
}
