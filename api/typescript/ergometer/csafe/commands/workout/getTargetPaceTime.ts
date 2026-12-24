import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetTargetPaceTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Target pace time, the counterpart of setTargetPaceTime.
         *
         * Command: CSAFE_PM_GET_TARGETPACETIME (0xBE), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, target pace time (most significant byte first), in 0.01 seconds
         * (the unit of setTargetPaceTime).
         */
        getTargetPaceTime(params: ICommandGetTargetPaceTime): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetTargetPaceTime, number>("getTargetPaceTime",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_TARGETPACETIME,
    (data) => { return data.getUint32(0, false); });
