import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetHorizontal extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The horizontal distance of the workout, without its unit (see getDistance).
         *
         * Command: CSAFE_GETHORIZONTAL_CMD (0xA1), public CSAFE short command.
         * Response: bytes 0-1 horizontal distance (least significant byte first), byte 2 units specifier
         * (not passed on).
         */
        getHorizontal(params: ICommandGetHorizontal): IBuffer;
    }
}
