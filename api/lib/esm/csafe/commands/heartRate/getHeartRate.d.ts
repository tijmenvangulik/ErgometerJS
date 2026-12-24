import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandHeartRate extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Current heart rate, in beats per minute.
         *
         * Command: CSAFE_GETHRCUR_CMD (0xB0), public CSAFE short command.
         * Response: byte 0, beats/min.
         */
        getHeartRate(params: ICommandHeartRate): IBuffer;
    }
}
