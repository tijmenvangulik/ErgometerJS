import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetCadence extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The stroke rate (cadence).
         *
         * Command: CSAFE_GETCADENCE_CMD (0xA7), public CSAFE short command.
         * Response: bytes 0-1 stroke rate (least significant byte first), byte 2 units specifier
         * (not passed on).
         */
        getCadence(params: ICommandGetCadence): IBuffer;
    }
}
