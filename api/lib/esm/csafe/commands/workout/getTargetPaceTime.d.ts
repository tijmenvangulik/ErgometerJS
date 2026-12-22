import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetTargetPaceTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** target pace time in 0.01 seconds, the counterpart of setTargetPaceTime */
        getTargetPaceTime(params: ICommandGetTargetPaceTime): IBuffer;
    }
}
