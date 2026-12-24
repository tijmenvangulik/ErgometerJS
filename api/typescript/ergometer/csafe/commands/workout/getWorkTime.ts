import * as defs from "../../typedefinitions.js";
import { commandManager, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { PerformanceMonitorBase } from "../../../performancemonitorBase.js";

export interface ICommandWorkTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The work time of the workout, passed on in milliseconds.
         *
         * Command: CSAFE_PM_GET_WORKTIME (0xA0), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: bytes 0-3 work time (least significant byte first), byte 4 fractional work time.
         * The spec gives no units; this command reads both as 0.01 seconds.
         */
        getWorkTime(params: ICommandWorkTime): IBuffer;
    }
}

commandManager.register((buffer: IBuffer, monitor: PerformanceMonitorBase) => {
    buffer.getWorkTime = function (params: ICommandWorkTime): IBuffer {
        buffer.addRawCommand({
            waitForResponse: true,
            command: defs.LONG_CFG_CMDS.SETUSERCFG1_CMD,
            detailCommand: defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_WORKTIME,
            onDataReceived: (data: DataView) => {
                if (params.onDataReceived) {
                    var timeInSeconds =
                        ((data.getUint8(0) +
                            (data.getUint8(1) << 8) +
                            (data.getUint8(2) << 16) +
                            (data.getUint8(3) << 24))) / 100;
                    var fraction = data.getUint8(4) / 100;
                    var workTimeMs = (timeInSeconds + fraction) * 1000;
                    params.onDataReceived(workTimeMs);
                }

            },
            onError: params.onError
        });
        return buffer;
    }
})
