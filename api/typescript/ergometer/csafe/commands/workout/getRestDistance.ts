import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetRestDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Rest distance.
         *
         * Command: CSAFE_PM_GET_RESTDISTANCE (0xA6), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-1, rest distance (most significant byte first).
         * The spec gives no unit; on a PM5 it is meters.
         */
        getRestDistance(params: ICommandGetRestDistance): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetRestDistance, number>("getRestDistance",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_RESTDISTANCE,
    (data) => { return data.getUint16(0, false); });
