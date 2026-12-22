import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetUserIdString extends ICommandParamsBase {
    userNumber: number;
    onDataReceived: (value: string) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the user id string of a log card / internal user */
        getUserIdString(params: ICommandGetUserIdString): IBuffer;
    }
}
