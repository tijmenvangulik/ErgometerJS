import type { ErrorHandler } from "../../../monitorBase.js";
export interface ICommandStrokeStats {
    onDataReceived: (strokeDistance: number, driveTime: number, strokeRecoveryTime: number, strokeCount: number) => void;
    onError?: ErrorHandler;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getStrokeStats(params: ICommandStrokeStats): IBuffer;
    }
}
