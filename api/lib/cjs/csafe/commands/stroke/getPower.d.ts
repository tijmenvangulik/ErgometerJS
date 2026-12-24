import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetPower extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The power of the last stroke, in watts.
         *
         * Command: CSAFE_GETPOWER_CMD (0xB4), public CSAFE short command.
         * Response: bytes 0-1 stroke watts (least significant byte first), byte 2 units specifier
         * (not passed on).
         */
        getPower(params: ICommandGetPower): IBuffer;
    }
}
