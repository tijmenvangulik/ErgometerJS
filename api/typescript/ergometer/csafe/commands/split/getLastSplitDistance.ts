import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetLastSplitDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** work distance of the last split in meters */
        getLastSplitDistance(params: ICommandGetLastSplitDistance): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetLastSplitDistance, number>("getLastSplitDistance",
    defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_LASTSPLITDISTANCE,
    (data) => { return data.getUint32(0, false); });
