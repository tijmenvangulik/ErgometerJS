import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandSetGameParams extends ICommandParamsBase {
    gameType: number;
    workoutDuration: number;
    splitDuration: number;
    targetPaceTime: number;
    targetAvgWatts: number;
    targetCaloriesPerHour: number;
    targetStrokeRate: number;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** usb only: the request is 29 bytes, too big for one 20 byte bluetooth packet */
        setGameParams(params: ICommandSetGameParams): IBuffer;
    }
}
