import { registerStandardProprietaryGetData } from "../../command_core.js";
registerStandardProprietaryGetData("getGameScore", 120 /* defs.PM_LONG_PULL_DATA_CMDS.PM_GET_GAME_SCORE */, (data) => { return { gameId: data.getUint8(0), score: data.getUint16(1, false) }; }, (params) => { return [0]; });
//# sourceMappingURL=getGameScore.js.map