import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetStroke500mPace extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** pace per 500m of the last stroke in 0.01 seconds */
        getStroke500mPace(params: ICommandGetStroke500mPace): IBuffer;
    }
}
