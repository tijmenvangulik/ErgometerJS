import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetSplitDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** work distance of the current split in meters */
        getSplitDistance(params: ICommandGetSplitDistance): IBuffer;
    }
}
