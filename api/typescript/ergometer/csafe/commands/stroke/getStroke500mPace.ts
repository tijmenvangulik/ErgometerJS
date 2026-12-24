import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetStroke500mPace extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Pace per 500m of the last stroke.
         *
         * Command: CSAFE_PM_GET_STROKE_500M_PACE (0xA8), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, pace per 500m (most significant byte first).
         * The spec gives no unit; on a PM5 it is 0.01 seconds.
         */
        getStroke500mPace(params: ICommandGetStroke500mPace): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetStroke500mPace, number>("getStroke500mPace",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKE_500MPACE,
    (data) => { return data.getUint32(0, false); });
