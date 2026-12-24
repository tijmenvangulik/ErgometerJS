import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetStrokePower extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Power of the last stroke, in watts.
         *
         * Command: CSAFE_PM_GET_STROKE_POWER (0xA9), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, stroke watts (most significant byte first).
         */
        getStrokePower(params: ICommandGetStrokePower): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetStrokePower, number>("getStrokePower",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKE_POWER,
    (data) => { return data.getUint32(0, false); });
