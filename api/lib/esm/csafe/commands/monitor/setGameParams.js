import { registerStandardProprietarySetData, uint32ToBytesMSB } from "../../command_core.js";
registerStandardProprietarySetData("setGameParams", 56 /* defs.PM_LONG_PUSH_DATA_CMDS.PM_SET_GAMEPARAMS */, (params) => {
    return [params.gameType]
        .concat(uint32ToBytesMSB(params.workoutDuration))
        .concat(uint32ToBytesMSB(params.splitDuration))
        .concat(uint32ToBytesMSB(params.targetPaceTime))
        .concat(uint32ToBytesMSB(params.targetAvgWatts))
        .concat(uint32ToBytesMSB(params.targetCaloriesPerHour))
        .concat([params.targetStrokeRate]);
});
//# sourceMappingURL=setGameParams.js.map