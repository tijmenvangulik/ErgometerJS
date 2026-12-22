"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetData)("getGameScore", 120 /* defs.PM_LONG_PULL_DATA_CMDS.PM_GET_GAME_SCORE */, (data) => { return { gameId: data.getUint8(0), score: data.getUint16(1, false) }; }, (params) => { return [0]; });
