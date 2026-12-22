import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetSerialNumber extends ICommandParamsBase {
    onDataReceived: (value: string) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the 9 digit serial number of the monitor */
        getSerialNumber(params: ICommandGetSerialNumber): IBuffer;
    }
}
