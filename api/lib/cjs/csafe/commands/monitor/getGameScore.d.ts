import { type ICommandParamsBase } from "../../command_core.js";
export interface IGameScore {
    gameId: number;
    score: number;
}
export interface ICommandGetGameScore extends ICommandParamsBase {
    onDataReceived: (value: IGameScore) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getGameScore(params: ICommandGetGameScore): IBuffer;
    }
}
