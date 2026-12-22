import { type ICommandParamsBase } from "../../command_core.js";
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
