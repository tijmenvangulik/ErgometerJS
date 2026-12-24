import * as defs from "../../typedefinitions.js";
import { commandManager, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { PerformanceMonitorBase } from "../../../performancemonitorBase.js";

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

commandManager.register((buffer: IBuffer, monitor: PerformanceMonitorBase) => {
    buffer.getWorkDistance = function (params: ICommandWorkDistance): IBuffer {
        buffer.addRawCommand({
            waitForResponse: true,
            command: defs.LONG_CFG_CMDS.SETUSERCFG1_CMD,
            detailCommand: defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_WORKDISTANCE,
            onDataReceived: (data: DataView) => {
                if (params.onDataReceived) {
                    var distance = (data.getUint8(0) +
                        (data.getUint8(1) << 8) +
                        (data.getUint8(2) << 16) +
                        (data.getUint8(3) << 24)) / 10;
                    var fraction = (data.getUint8(4) / 10.0);
                    var workDistance = distance + fraction;
                    params.onDataReceived(workDistance)
                }

            },
            onError: params.onError
        });
        return buffer;
    }
})
