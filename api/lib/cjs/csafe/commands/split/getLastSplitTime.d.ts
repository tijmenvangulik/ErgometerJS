import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetLastSplitTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** elapsed time of the last split in 0.01 seconds */
        getLastSplitTime(params: ICommandGetLastSplitTime): IBuffer;
    }
}
