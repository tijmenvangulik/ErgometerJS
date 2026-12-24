import * as defs from "../../typedefinitions.js";
import { commandManager, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { PerformanceMonitorBase } from "../../../performancemonitorBase.js";

export interface ICommandDragFactor extends ICommandParamsBase {
    onDataReceived: (state: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The drag factor.
         *
         * Command: CSAFE_PM_GET_DRAGFACTOR (0xC1), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: byte 0, drag factor.
         */
        getDragFactor(params: ICommandDragFactor): IBuffer;
    }
}

commandManager.register((buffer: IBuffer, monitor: PerformanceMonitorBase) => {
    buffer.getDragFactor = function (params: ICommandDragFactor): IBuffer {
        buffer.addRawCommand({
            waitForResponse: true,
            command: defs.LONG_CFG_CMDS.SETUSERCFG1_CMD,
            detailCommand: defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_DRAGFACTOR,
            onDataReceived: (data: DataView) => {
                if (params.onDataReceived) params.onDataReceived(data.getUint8(0))
            },
            onError: params.onError
        });
        return buffer;
    }
})
