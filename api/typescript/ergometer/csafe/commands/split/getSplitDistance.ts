import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetSplitDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** work distance of the current split in meters */
        getSplitDistance(params: ICommandGetSplitDistance): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetSplitDistance, number>("getSplitDistance",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_SPLITDISTANCE,
    (data) => { return data.getUint32(0, false); });
