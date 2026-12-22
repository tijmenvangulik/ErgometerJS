"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietarySetData)("setGameParams", 56 /* defs.PM_LONG_PUSH_DATA_CMDS.PM_SET_GAMEPARAMS */, (params) => {
    return [params.gameType]
        .concat((0, command_core_js_1.uint32ToBytesMSB)(params.workoutDuration))
        .concat((0, command_core_js_1.uint32ToBytesMSB)(params.splitDuration))
        .concat((0, command_core_js_1.uint32ToBytesMSB)(params.targetPaceTime))
        .concat((0, command_core_js_1.uint32ToBytesMSB)(params.targetAvgWatts))
        .concat((0, command_core_js_1.uint32ToBytesMSB)(params.targetCaloriesPerHour))
        .concat([params.targetStrokeRate]);
});
