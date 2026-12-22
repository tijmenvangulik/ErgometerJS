import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetProjectedWorkDistance extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** projected work distance in meters */
        getProjectedWorkDistance(params: ICommandGetProjectedWorkDistance): IBuffer;
    }
}
