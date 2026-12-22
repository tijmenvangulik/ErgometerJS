import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetLastSplitDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** work distance of the last split in meters */
        getLastSplitDistance(params: ICommandGetLastSplitDistance): IBuffer;
    }
}
