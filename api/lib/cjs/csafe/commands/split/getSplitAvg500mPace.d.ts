import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetSplitAvg500mPace extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** average pace per 500m of the current split in 0.01 seconds */
        getSplitAvg500mPace(params: ICommandGetSplitAvg500mPace): IBuffer;
    }
}
