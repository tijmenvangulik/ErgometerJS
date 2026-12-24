import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandWorkDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The work distance of the workout.
         *
         * Command: CSAFE_PM_GET_WORKDISTANCE (0xA3), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: bytes 0-3 work distance (least significant byte first), byte 4 fractional work
         * distance. The spec gives no units; this command divides both by 10.
         */
        getWorkDistance(params: ICommandWorkDistance): IBuffer;
    }
}
