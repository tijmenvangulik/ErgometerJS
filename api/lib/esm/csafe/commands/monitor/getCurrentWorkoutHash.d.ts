import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetCurrentWorkoutHash extends ICommandParamsBase {
    onDataReceived: (value: string) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The hash of the current (last logged) workout, as 16 uppercase hex characters, most significant byte first.
         * The Bluetooth logged workout characteristic (0x003F) sends the same hash.
         *
         * Command: CSAFE_PM_GET_CURRENT_WORKOUT_HASH (0x72), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Sends: byte 0, 0 (unused).
         * Response: bytes 0-7 hash (most significant byte first), bytes 8-15 0 (unused).
         */
        getCurrentWorkoutHash(params: ICommandGetCurrentWorkoutHash): IBuffer;
    }
}
