import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetHeartRateState extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the heart rate state */
        getHeartRateState(params: ICommandGetHeartRateState): IBuffer;
    }
}
