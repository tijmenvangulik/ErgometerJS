import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetBatteryLevelPercent extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The battery level, in percent.
         *
         * Command: CSAFE_PM_GET_BATTERYLEVELPERCENT (0x97), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0, battery level percent.
         */
        getBatteryLevelPercent(params: ICommandGetBatteryLevelPercent): IBuffer;
    }
}
