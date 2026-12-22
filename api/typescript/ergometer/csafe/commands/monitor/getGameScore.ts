import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetData, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface IGameScore {
    gameId: number;
    score: number;   //fish/darts 1 point, target 0.1%
}
export interface ICommandGetGameScore extends ICommandParamsBase {
    onDataReceived: (value: IGameScore) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getGameScore(params: ICommandGetGameScore): IBuffer;
    }
}

registerStandardProprietaryGetData<ICommandGetGameScore, IGameScore>("getGameScore",
    defs.PM_LONG_PULL_DATA_CMDS.PM_GET_GAME_SCORE,
    (data) => { return { gameId: data.getUint8(0), score: data.getUint16(1, false) }; },
    (params) => { return [0]; });
