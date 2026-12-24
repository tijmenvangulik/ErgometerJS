import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetLastSplitDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Work distance of the last (finished) split.
         *
         * Command: CSAFE_PM_GET_LAST_SPLITDISTANCE (0xBC), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, last work distance per split (most significant byte first).
         * The spec gives no unit; on a PM5 it is meters.
         */
        getLastSplitDistance(params: ICommandGetLastSplitDistance): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetLastSplitDistance, number>("getLastSplitDistance",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_LASTSPLITDISTANCE,
    (data) => { return data.getUint32(0, false); });
