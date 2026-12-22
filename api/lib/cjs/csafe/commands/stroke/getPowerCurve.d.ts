import type { ErrorHandler } from "../../../monitorBase.js";
export interface ICommandPowerCurve {
    onDataReceived: (curve: number[]) => void;
    onError?: ErrorHandler;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getPowerCurve(params: ICommandPowerCurve): IBuffer;
    }
}
