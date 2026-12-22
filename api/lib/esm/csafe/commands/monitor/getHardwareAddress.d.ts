import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetHardwareAddressParams extends ICommandParamsBase {
    onDataReceived: (hwAddress: number[]) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getHardwareAddress(params: ICommandGetHardwareAddressParams): IBuffer;
    }
}
