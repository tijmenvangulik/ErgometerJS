import { type ICommandParamsBase } from "../../command_core.js";
export interface IVersion {
    ManufacturerId: number;
    CID: number;
    Model: number;
    HardwareVersion: number;
    FirmwareVersion: number;
}
export interface ICommandGetVersion extends ICommandParamsBase {
    onDataReceived: (version: IVersion) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getVersion(params: ICommandGetVersion): IBuffer;
    }
}
