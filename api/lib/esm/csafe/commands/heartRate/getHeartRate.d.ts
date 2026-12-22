import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandHeartRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getHeartRate(params: ICommandParamsBase): IBuffer;
    }
}
