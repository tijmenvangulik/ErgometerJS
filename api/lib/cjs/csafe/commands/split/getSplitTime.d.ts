import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetSplitTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** elapsed time of the current split in 0.01 seconds */
        getSplitTime(params: ICommandGetSplitTime): IBuffer;
    }
}
