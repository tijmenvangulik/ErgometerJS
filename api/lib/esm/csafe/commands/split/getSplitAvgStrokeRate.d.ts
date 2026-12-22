import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetSplitAvgStrokeRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average stroke rate of the current split/interval */
        getSplitAvgStrokeRate(params: ICommandGetSplitAvgStrokeRate): IBuffer;
    }
}
