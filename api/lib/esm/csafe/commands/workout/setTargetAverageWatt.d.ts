import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandsetTargetAverageWattParams extends ICommandParamsBase {
    value: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the target average power, in watts.
         *
         * Command: CSAFE_PM_SET_TARGETAVGWATTS (0x15), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: bytes 0-1, average watts (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setTargetAverageWatt(params: ICommandsetTargetAverageWattParams): IBuffer;
    }
}
