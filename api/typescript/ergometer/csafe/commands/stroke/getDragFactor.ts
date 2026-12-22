import * as defs from "../../typedefinitions.js";
import { commandManager, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { PerformanceMonitorBase } from "../../../performancemonitorBase.js";

export interface ICommandDragFactor extends ICommandParamsBase {
    onDataReceived: (state: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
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
