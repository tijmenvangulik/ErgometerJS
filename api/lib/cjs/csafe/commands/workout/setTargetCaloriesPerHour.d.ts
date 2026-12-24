import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandssTargetCaloriesPerHourParams extends ICommandParamsBase {
    value: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the target caloric burn rate, in calories per hour.
         *
         * Command: CSAFE_PM_SET_TARGETCALSPERHR (0x16), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: bytes 0-1, cals/hr (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setTargetCaloriesPerHour(params: ICommandssTargetCaloriesPerHourParams): IBuffer;
    }
}
