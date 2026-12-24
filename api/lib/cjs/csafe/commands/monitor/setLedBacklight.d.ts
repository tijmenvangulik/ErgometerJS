import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandSetLedBacklightParams extends ICommandParamsBase {
    enabled: boolean;
    intensity?: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Switch the led backlight of the PM on or off and set its intensity.
         *
         * Command: CSAFE_PM_SET_LEDBACKLIGHT (0x3B), C2 proprietary, sent in the CSAFE_SETPMDATA_CMD (0x77) wrapper.
         * Sends: byte 0 state (1 enabled, 0 disabled), byte 1 intensity (0 - 100%).
         * Response: none, only the status byte of the frame.
         */
        setLedBacklight(params: ICommandSetLedBacklightParams): IBuffer;
    }
}
