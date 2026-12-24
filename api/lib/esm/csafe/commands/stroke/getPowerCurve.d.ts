import type { ErrorHandler } from "../../../monitorBase.js";
export interface ICommandPowerCurve {
    onDataReceived: (curve: number[]) => void;
    onError?: ErrorHandler;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The force curve of the last drive. The curve is read in blocks: this command sends itself
         * again until the end of the curve is found, and then passes the whole curve on.
         * The spec advises to poll getStrokeState until the recovery state, and then read the curve.
         *
         * Command: CSAFE_PM_GET_FORCEPLOTDATA (0x6B), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Sends: byte 0, block length in bytes (max 32, so 16 values; this command asks for 20).
         * Response: always 33 bytes. Byte 0 is the number of valid data bytes, followed by 16 bit
         * values, least significant byte first. The spec gives no unit.
         */
        getPowerCurve(params: ICommandPowerCurve): IBuffer;
    }
}
