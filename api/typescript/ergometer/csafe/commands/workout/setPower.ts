import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardSet, type IBuffer, type ICommandSetStandardValue } from "../../command_core.js";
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

registerStandardSet<ICommandPowerParams>("setPower",
    defs.LONG_DATA_CMDS.SETPOWER_CMD,
    (params) => { return [utils.getByte(params.value, 0), utils.getByte(params.value, 1), params.unit]; });
