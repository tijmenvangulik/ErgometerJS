import { type ICommandSetStandardValue } from "../../command_core.js";
import type { Unit } from "../../../typedefinitions.js";
export interface ICommandPowerParams extends ICommandSetStandardValue {
    unit: Unit;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the power goal of a public CSAFE workout. On the PM this also sets the target pace
         * of the pace boat, for all display units.
         *
         * Command: CSAFE_SETPOWER_CMD (0x34), public CSAFE long command.
         * Sends: bytes 0-1 stroke watts (least significant byte first), byte 2 units specifier
         * (0x58 watts).
         * Response: none, only the status byte of the frame.
         */
        setPower(params: ICommandPowerParams): IBuffer;
    }
}
