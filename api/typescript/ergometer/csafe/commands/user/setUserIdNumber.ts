import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetConfig, uint32ToBytesMSB, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandSetUserIdNumberParams extends ICommandParamsBase {
    userNumber: number;
    userId: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setUserIdNumber(params: ICommandSetUserIdNumberParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetUserIdNumberParams>("setUserIdNumber",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_USER_ID,
    (params) => { return [params.userNumber].concat(uint32ToBytesMSB(params.userId)); });
