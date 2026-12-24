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
        /**
         * The CSAFE version information of the PM.
         *
         * Command: CSAFE_GETVERSION_CMD (0x91), public CSAFE short command.
         * Response: byte 0 manufacturer id (22 for Concept2), byte 1 class id (2), byte 2 model
         * (3 PM3, 4 PM4, 5 PM5), bytes 3-4 hardware version, bytes 5-6 software (firmware) version,
         * both least significant byte first.
         */
        getVersion(params: ICommandGetVersion): IBuffer;
    }
}
