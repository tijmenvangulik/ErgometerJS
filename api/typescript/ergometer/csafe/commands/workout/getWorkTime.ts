import * as defs from "../../typedefinitions.js";
import { commandManager, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { PerformanceMonitorBase } from "../../../performancemonitorBase.js";

export interface ICommandWorkTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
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
