import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetHardwareVersion extends ICommandParamsBase {
    onDataReceived: (value: string) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the hardware version of the monitor as text */
        getHardwareVersion(params: ICommandGetHardwareVersion): IBuffer;
    }
}
