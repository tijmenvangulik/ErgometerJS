import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetProjectedWorkTime extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** projected work time in 0.01 seconds */
        getProjectedWorkTime(params: ICommandGetProjectedWorkTime): IBuffer;
    }
}
