import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandSetAuthenticationPasswordParams extends ICommandParamsBase {
    hwAddress: number[];
    password: number[];
    onDataReceived?: (result: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        setAuthenticationPassword(params: ICommandSetAuthenticationPasswordParams): IBuffer;
    }
}
