import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetFirmwareVersion extends ICommandParamsBase {
    onDataReceived: (value: string) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the firmware version of the monitor as text */
        getFirmwareVersion(params: ICommandGetFirmwareVersion): IBuffer;
    }
}
