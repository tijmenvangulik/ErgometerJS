import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetData, uint32ToBytesMSB, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandSetGameParams extends ICommandParamsBase {
    gameType: number;
    workoutDuration: number;    //0.01 seconds
    splitDuration: number;      //0.01 seconds
    targetPaceTime: number;     //0.01 seconds
    targetAvgWatts: number;
    targetCaloriesPerHour: number;
    targetStrokeRate: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the parameters of a game.
         * Usb only: the request is 29 bytes, too big for one 20 byte bluetooth packet.
         *
         * Command: CSAFE_PM_SET_GAMEPARAMS (0x38), C2 proprietary, sent in the CSAFE_SETPMDATA_CMD (0x77) wrapper.
         * Sends: byte 0 game type id, then 4 bytes each, most significant byte first: workout duration
         * time, split duration time, target pace time, target average watts, target calories per hour;
         * byte 21 target stroke rate. The spec gives no units.
         * Response: none, only the status byte of the frame.
         */
        setGameParams(params: ICommandSetGameParams): IBuffer;
    }
}

registerStandardProprietarySetData<ICommandSetGameParams>("setGameParams",
    defs.PM_LONG_PUSH_DATA_CMDS.PM_SET_GAMEPARAMS,
    (params) => {
        return [params.gameType]
            .concat(uint32ToBytesMSB(params.workoutDuration))
            .concat(uint32ToBytesMSB(params.splitDuration))
            .concat(uint32ToBytesMSB(params.targetPaceTime))
            .concat(uint32ToBytesMSB(params.targetAvgWatts))
            .concat(uint32ToBytesMSB(params.targetCaloriesPerHour))
            .concat([params.targetStrokeRate]);
    });
