import type { ErrorHandler } from "../../../monitorBase.js";
export interface ICommandStrokeStats {
    onDataReceived: (strokeDistance: number, driveTime: number, strokeRecoveryTime: number, strokeCount: number) => void;
    onError?: ErrorHandler;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Statistics of the last stroke. Passes on the stroke distance (divided by 100), the drive time,
         * the recovery time and the stroke count (drive counter).
         *
         * Command: CSAFE_PM_GET_STROKESTATS (0x6E), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Sends: byte 0, 0 (unused).
         * Response: bytes 0-1 stroke distance, byte 2 drive time, bytes 3-4 recovery time,
         * byte 5 stroke length, bytes 6-7 drive counter, bytes 8-9 peak drive force,
         * bytes 10-11 impulse drive force, bytes 12-13 average drive force, bytes 14-15 work per stroke.
         * The spec gives the 2 byte values most significant byte first; this command reads them
         * least significant byte first. The spec gives no units.
         */
        getStrokeStats(params: ICommandStrokeStats): IBuffer;
    }
}
