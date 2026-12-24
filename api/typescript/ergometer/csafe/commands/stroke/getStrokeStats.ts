import * as defs from "../../typedefinitions.js";
import { commandManager, type IBuffer } from "../../command_core.js";
import type { ErrorHandler } from "../../../monitorBase.js";
import type { PerformanceMonitorBase } from "../../../performancemonitorBase.js";

export interface ICommandStrokeStats {
    onDataReceived: (strokeDistance : number,driveTime : number,strokeRecoveryTime : number,strokeCount : number) => void;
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

commandManager.register((buffer: IBuffer, monitor: PerformanceMonitorBase) => {

    buffer.getStrokeStats = function (params: ICommandStrokeStats): IBuffer {

        buffer.addRawCommand({
            waitForResponse: true,
            command: defs.LONG_CFG_CMDS.SETUSERCFG1_CMD,
            data:[0],
            detailCommand: defs.PM_LONG_PULL_DATA_CMDS.CSAFE_PM_GET_STROKESTATS,
            onError: params.onError,
            onDataReceived: (data: DataView) => {
                /*
Byte 0: Stroke Distance (MSB)
Byte 1: Stroke Distance (LSB)
Byte 2: Stroke Drive Time
Byte 3: Stroke Recovery Time (MSB)
Byte 4: Stroke Recovery Time (LSB)
Byte 5: Stroke Length
Byte 6: Drive Counter (MSB)
Byte 7: Drive Counter (LSB)
Byte 8: Peak Drive Force (MSB)
Byte 9: Peak Drive Force (LSB)
Byte 10: Impulse Drive Force (MSB)
Byte 11: Impulse Drive Force (LSB)
Byte 12: Avg Drive Force (MSB)
Byte 13: Avg Drive Force (LSB)
Byte 14: Work Per Stroke (MSB)
Byte 15: Work Per Stroke (LSB)
                */
                if (params.onDataReceived && data.byteLength>=8) { //bytes 0-7 are read
                    var strokeDistance= (data.getUint8(0)+data.getUint8(1)*256)/100;
                    var driveTime=data.getUint8(2);
                    var strokeRecoveryTime= data.getUint8(3)+data.getUint8(4)*256;
                    var strokeCount=  data.getUint8(6)+data.getUint8(7)*256;
                    params.onDataReceived(strokeDistance,driveTime,strokeRecoveryTime,strokeCount);
                }

            }
        });
        return buffer;
    }
});
