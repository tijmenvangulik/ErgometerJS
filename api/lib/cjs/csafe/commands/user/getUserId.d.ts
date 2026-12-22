import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetUserId extends ICommandParamsBase {
    onDataReceived: (value: string) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the user id as ascii digits (number of digits depends on the id digits configuration) */
        getUserId(params: ICommandGetUserId): IBuffer;
    }
}
