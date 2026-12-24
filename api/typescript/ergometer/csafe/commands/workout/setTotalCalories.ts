import * as defs from "../../typedefinitions.js";
import * as utils from "../../../utils.js";
import { registerStandardSet, type IBuffer, type ICommandSetStandardValue } from "../../command_core.js";

declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the total calories goal of a public CSAFE workout. The spec notes that on the PM
         * a power goal (setPower) is enough to set the target pace for all display units.
         *
         * Command: CSAFE_SETCALORIES_CMD (0x23), public CSAFE long command.
         * Sends: bytes 0-1, total calories (least significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setTotalCalories(params: ICommandSetStandardValue): IBuffer;
    }
}

registerStandardSet<ICommandSetStandardValue>("setTotalCalories",
    defs.LONG_DATA_CMDS.SETCALORIES_CMD,
    (params) => { return [utils.getByte(params.value, 0), utils.getByte(params.value, 1)]; });
