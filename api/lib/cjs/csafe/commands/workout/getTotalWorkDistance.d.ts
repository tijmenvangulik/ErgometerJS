import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetTotalWorkDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** total work distance in meters */
        getTotalWorkDistance(params: ICommandGetTotalWorkDistance): IBuffer;
    }
}
