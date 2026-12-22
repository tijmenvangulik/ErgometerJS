import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetLastRestDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** distance of the last rest interval in meters */
        getLastRestDistance(params: ICommandGetLastRestDistance): IBuffer;
    }
}
