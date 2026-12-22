import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetSplitAvgPower extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average power of the current split in watts */
        getSplitAvgPower(params: ICommandGetSplitAvgPower): IBuffer;
    }
}
