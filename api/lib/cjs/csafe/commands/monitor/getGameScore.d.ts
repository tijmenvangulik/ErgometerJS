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
        /**
         * The score of the game played on the PM.
         *
         * Command: CSAFE_PM_GET_GAME_SCORE (0x78), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Sends: byte 0, 0 (unused).
         * Response: byte 0 game id (0 none, 1 fish, 2 darts, 3 target basic, 4 target advanced,
         * 5 cross training), bytes 1-2 score (most significant byte first): 1 point per unit
         * for fish and darts, 0.1% per unit for target.
         */
        getGameScore(params: ICommandGetGameScore): IBuffer;
    }
}
