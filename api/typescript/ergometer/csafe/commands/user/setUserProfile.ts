import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetConfig, uint16ToBytesMSB, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandSetUserProfileParams extends ICommandParamsBase {
    userNumber: number;
    weight: number;
    dobDay: number;
    dobMonth: number;
    dobYear: number;
    gender: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setUserProfile(params: ICommandSetUserProfileParams): IBuffer;
    }
}

registerStandardProprietarySetConfig<ICommandSetUserProfileParams>("setUserProfile",
    defs.PM_LONG_PUSH_CFG_CMDS.PM_SET_USER_PROFILE,
    (params) => {
        return [params.userNumber]
            .concat(uint16ToBytesMSB(params.weight))
            .concat([params.dobDay, params.dobMonth])
            .concat(uint16ToBytesMSB(params.dobYear))
            .concat([params.gender]);
    });
