import * as defs from "../../typedefinitions.js";
import { commandManager, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { StrokeState } from "../../../typedefinitions.js";
import type { PerformanceMonitorBase } from "../../../performancemonitorBase.js";

export interface ICommandStrokeState extends ICommandParamsBase {
    onDataReceived: (state: StrokeState) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The state of the current stroke.
         *
         * Command: CSAFE_PM_GET_STROKESTATE (0xBF), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: byte 0: 0 waiting for the flywheel to reach its minimum speed, 1 waiting for
         * the flywheel to accelerate, 2 driving, 3 dwelling after the drive, 4 recovery.
         */
        getStrokeState(params: ICommandStrokeState): IBuffer;
    }
}

commandManager.register((buffer: IBuffer, monitor: PerformanceMonitorBase) => {
    buffer.getStrokeState = function (params: ICommandStrokeState): IBuffer {
        buffer.addRawCommand({
            waitForResponse: true,
            command: defs.LONG_CFG_CMDS.SETUSERCFG1_CMD,
            detailCommand: defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKESTATE,
            onDataReceived: (data: DataView) => {
                if (params.onDataReceived) params.onDataReceived(data.getUint8(0))
            },
            onError: params.onError
        });
        return buffer;
    }
})
