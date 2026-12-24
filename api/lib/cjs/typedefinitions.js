"use strict";
/**
 * Created by tijmen on 28-12-15.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Unit = exports.Program = exports.PowerCurveSource = exports.SampleRate = exports.WorkoutDurationType = exports.StrokeState = exports.RowingState = exports.WorkoutState = exports.IntervalType = exports.ScreenValueCsafe = exports.ScreenValue = exports.ScreenType = exports.GameId = exports.WorkoutType = exports.ErgmachineType = exports.RowingSampleRate = void 0;
var RowingSampleRate;
(function (RowingSampleRate) {
    RowingSampleRate[RowingSampleRate["rate1sec"] = 0] = "rate1sec";
    RowingSampleRate[RowingSampleRate["rate500ms"] = 1] = "rate500ms";
    RowingSampleRate[RowingSampleRate["rate250ms"] = 2] = "rate250ms";
    RowingSampleRate[RowingSampleRate["rate100ms"] = 3] = "rate100ms";
})(RowingSampleRate || (exports.RowingSampleRate = RowingSampleRate = {}));
var ErgmachineType;
(function (ErgmachineType) {
    ErgmachineType[ErgmachineType["staticD"] = 0] = "staticD";
    ErgmachineType[ErgmachineType["staticC"] = 1] = "staticC";
    ErgmachineType[ErgmachineType["staticA"] = 2] = "staticA";
    ErgmachineType[ErgmachineType["staticB"] = 3] = "staticB";
    ErgmachineType[ErgmachineType["staticE"] = 5] = "staticE";
    ErgmachineType[ErgmachineType["staticDynamic"] = 8] = "staticDynamic";
    ErgmachineType[ErgmachineType["slidesA"] = 16] = "slidesA";
    ErgmachineType[ErgmachineType["slidesB"] = 17] = "slidesB";
    ErgmachineType[ErgmachineType["slidesC"] = 18] = "slidesC";
    ErgmachineType[ErgmachineType["slidesD"] = 19] = "slidesD";
    ErgmachineType[ErgmachineType["slidesE"] = 20] = "slidesE";
    ErgmachineType[ErgmachineType["slidesDynamic"] = 32] = "slidesDynamic";
    ErgmachineType[ErgmachineType["staticDyno"] = 64] = "staticDyno";
    ErgmachineType[ErgmachineType["staticSki"] = 128] = "staticSki";
    /** not the number of machine types of the spec (227); kept at 129 for compatibility */
    ErgmachineType[ErgmachineType["num"] = 129] = "num";
    ErgmachineType[ErgmachineType["staticSimulator"] = 7] = "staticSimulator";
    ErgmachineType[ErgmachineType["staticSkiSimulator"] = 143] = "staticSkiSimulator";
    /** bike, no arms */
    ErgmachineType[ErgmachineType["bike"] = 192] = "bike";
    ErgmachineType[ErgmachineType["bikeArms"] = 193] = "bikeArms";
    ErgmachineType[ErgmachineType["bikeNoArms"] = 194] = "bikeNoArms";
    ErgmachineType[ErgmachineType["bikeSimulator"] = 207] = "bikeSimulator";
    ErgmachineType[ErgmachineType["multiErgRow"] = 224] = "multiErgRow";
    ErgmachineType[ErgmachineType["multiErgSki"] = 225] = "multiErgSki";
    ErgmachineType[ErgmachineType["multiErgBike"] = 226] = "multiErgBike";
})(ErgmachineType || (exports.ErgmachineType = ErgmachineType = {}));
//Workout Type
var WorkoutType;
(function (WorkoutType) {
    WorkoutType[WorkoutType["justRowNoSplits"] = 0] = "justRowNoSplits";
    WorkoutType[WorkoutType["justRowSplits"] = 1] = "justRowSplits";
    WorkoutType[WorkoutType["fixedDistanceNoAplits"] = 2] = "fixedDistanceNoAplits";
    WorkoutType[WorkoutType["fixedDistanceSplits"] = 3] = "fixedDistanceSplits";
    WorkoutType[WorkoutType["fixedTimeNoAplits"] = 4] = "fixedTimeNoAplits";
    WorkoutType[WorkoutType["fixedTimeSplits"] = 5] = "fixedTimeSplits";
    WorkoutType[WorkoutType["fixedTimeInterval"] = 6] = "fixedTimeInterval";
    WorkoutType[WorkoutType["fixedDistanceInterval"] = 7] = "fixedDistanceInterval";
    WorkoutType[WorkoutType["variableInterval"] = 8] = "variableInterval";
    WorkoutType[WorkoutType["variableUndefinedRestInterval"] = 9] = "variableUndefinedRestInterval";
    WorkoutType[WorkoutType["fixedCalorie"] = 10] = "fixedCalorie";
    WorkoutType[WorkoutType["fixedWattMinutes"] = 11] = "fixedWattMinutes";
    WorkoutType[WorkoutType["fixedCalorieInterval"] = 12] = "fixedCalorieInterval";
})(WorkoutType || (exports.WorkoutType = WorkoutType = {}));
/**
 * Game ID, the values of the Game ID enum in appendix A of the Concept2 CSAFE spec.
 * In AdditionalWorkoutSummaryData2.gameIdentifier it is in the lowest 4 bits (`gameIdentifier & 0x0F`).
 */
var GameId;
(function (GameId) {
    GameId[GameId["none"] = 0] = "none";
    GameId[GameId["fish"] = 1] = "fish";
    GameId[GameId["dart"] = 2] = "dart";
    GameId[GameId["targetBasic"] = 3] = "targetBasic";
    GameId[GameId["targetAdvanced"] = 4] = "targetAdvanced";
    GameId[GameId["crossTraining"] = 5] = "crossTraining";
})(GameId || (exports.GameId = GameId = {}));
var ScreenType;
(function (ScreenType) {
    ScreenType[ScreenType["None"] = 0] = "None";
    ScreenType[ScreenType["Workout"] = 1] = "Workout";
    ScreenType[ScreenType["Race"] = 2] = "Race";
    ScreenType[ScreenType["Csave"] = 3] = "Csave";
    ScreenType[ScreenType["Diagnostic"] = 4] = "Diagnostic";
    ScreenType[ScreenType["Manufacturing"] = 5] = "Manufacturing";
})(ScreenType || (exports.ScreenType = ScreenType = {}));
var ScreenValue;
(function (ScreenValue) {
    ScreenValue[ScreenValue["None"] = 0] = "None";
    ScreenValue[ScreenValue["PrepareToRowWorkout"] = 1] = "PrepareToRowWorkout";
    ScreenValue[ScreenValue["TerminateWorkout"] = 2] = "TerminateWorkout";
    ScreenValue[ScreenValue["RearmWorkout"] = 3] = "RearmWorkout";
    ScreenValue[ScreenValue["RefreshLogCard"] = 4] = "RefreshLogCard";
    ScreenValue[ScreenValue["PrepareToRaceStart"] = 5] = "PrepareToRaceStart";
    ScreenValue[ScreenValue["GoToMainScreen"] = 6] = "GoToMainScreen";
    ScreenValue[ScreenValue["LogCardBusyWarning"] = 7] = "LogCardBusyWarning";
    ScreenValue[ScreenValue["LogCardSelectUser"] = 8] = "LogCardSelectUser";
    ScreenValue[ScreenValue["ResetRaceParams"] = 9] = "ResetRaceParams";
    ScreenValue[ScreenValue["CableTestSlave"] = 10] = "CableTestSlave";
    ScreenValue[ScreenValue["FishGame"] = 11] = "FishGame";
    ScreenValue[ScreenValue["DisplayParticipantInfo"] = 12] = "DisplayParticipantInfo";
    ScreenValue[ScreenValue["DisplayParticipantInfoConfirm"] = 13] = "DisplayParticipantInfoConfirm";
    ScreenValue[ScreenValue["ChangeDisplayTypeTarget"] = 20] = "ChangeDisplayTypeTarget";
    ScreenValue[ScreenValue["ChangeDisplayTypeStandard"] = 21] = "ChangeDisplayTypeStandard";
    ScreenValue[ScreenValue["ChangeDisplayTypeForceVelocity"] = 22] = "ChangeDisplayTypeForceVelocity";
    ScreenValue[ScreenValue["ChangeDisplayTypePaceBoat"] = 23] = "ChangeDisplayTypePaceBoat";
    ScreenValue[ScreenValue["ChangeDisplayTypePerStroke"] = 24] = "ChangeDisplayTypePerStroke";
    ScreenValue[ScreenValue["ChangeDisplayTypeSimple"] = 25] = "ChangeDisplayTypeSimple";
    ScreenValue[ScreenValue["ChangeUnitsTypeTimeMeters"] = 30] = "ChangeUnitsTypeTimeMeters";
    ScreenValue[ScreenValue["ChangeUnitsTypePace"] = 31] = "ChangeUnitsTypePace";
    ScreenValue[ScreenValue["ChangeUnitsTypeWatts"] = 32] = "ChangeUnitsTypeWatts";
    ScreenValue[ScreenValue["ChangeUnitsTypeCaloricBurnRate"] = 33] = "ChangeUnitsTypeCaloricBurnRate";
    ScreenValue[ScreenValue["TargetGameBasic"] = 34] = "TargetGameBasic";
    ScreenValue[ScreenValue["TargetGameAdvanced"] = 35] = "TargetGameAdvanced";
    ScreenValue[ScreenValue["DartGame"] = 36] = "DartGame";
    ScreenValue[ScreenValue["GoToUsbWaitReady"] = 37] = "GoToUsbWaitReady";
    ScreenValue[ScreenValue["TachCableTestDisable"] = 38] = "TachCableTestDisable";
    ScreenValue[ScreenValue["TachSimDisable"] = 39] = "TachSimDisable";
    ScreenValue[ScreenValue["TachSimEnableRate1"] = 40] = "TachSimEnableRate1";
    ScreenValue[ScreenValue["TachSimEnableRate2"] = 41] = "TachSimEnableRate2";
    ScreenValue[ScreenValue["TachSimEnableRate3"] = 42] = "TachSimEnableRate3";
    ScreenValue[ScreenValue["TachSimEnableRate4"] = 43] = "TachSimEnableRate4";
    ScreenValue[ScreenValue["TachSimEnableRate5"] = 44] = "TachSimEnableRate5";
    ScreenValue[ScreenValue["TachCableTestEnable"] = 45] = "TachCableTestEnable";
    ScreenValue[ScreenValue["ChangeUnitsTypeCalories"] = 46] = "ChangeUnitsTypeCalories";
    ScreenValue[ScreenValue["ScreenRedraw"] = 255] = "ScreenRedraw"; /**< Screen redraw (255). */
})(ScreenValue || (exports.ScreenValue = ScreenValue = {}));
/** screen values for screen type Csave (the CSAFE screen type), spec OBJ_SCREENVALUECSAFE_T */
var ScreenValueCsafe;
(function (ScreenValueCsafe) {
    ScreenValueCsafe[ScreenValueCsafe["None"] = 0] = "None";
    ScreenValueCsafe[ScreenValueCsafe["UserId"] = 1] = "UserId";
    ScreenValueCsafe[ScreenValueCsafe["PrepareToRowWorkout"] = 2] = "PrepareToRowWorkout";
    ScreenValueCsafe[ScreenValueCsafe["GoToMainScreen"] = 3] = "GoToMainScreen";
    ScreenValueCsafe[ScreenValueCsafe["Custom"] = 4] = "Custom";
    ScreenValueCsafe[ScreenValueCsafe["RaceChannelOpen"] = 250] = "RaceChannelOpen";
    ScreenValueCsafe[ScreenValueCsafe["RaceChannelClose"] = 251] = "RaceChannelClose";
    ScreenValueCsafe[ScreenValueCsafe["ScreenRedraw"] = 255] = "ScreenRedraw";
})(ScreenValueCsafe || (exports.ScreenValueCsafe = ScreenValueCsafe = {}));
//Interval Type
var IntervalType;
(function (IntervalType) {
    IntervalType[IntervalType["time"] = 0] = "time";
    IntervalType[IntervalType["distance"] = 1] = "distance";
    IntervalType[IntervalType["rest"] = 2] = "rest";
    IntervalType[IntervalType["timertUndefined"] = 3] = "timertUndefined";
    IntervalType[IntervalType["distanceRestUndefined"] = 4] = "distanceRestUndefined";
    IntervalType[IntervalType["restUndefined"] = 5] = "restUndefined";
    IntervalType[IntervalType["calories"] = 6] = "calories";
    IntervalType[IntervalType["calRestUndefined"] = 7] = "calRestUndefined";
    IntervalType[IntervalType["wattMinute"] = 8] = "wattMinute";
    IntervalType[IntervalType["wattMinuteRestUndefined"] = 9] = "wattMinuteRestUndefined";
    IntervalType[IntervalType["none"] = 255] = "none";
})(IntervalType || (exports.IntervalType = IntervalType = {}));
// Workout State
var WorkoutState;
(function (WorkoutState) {
    WorkoutState[WorkoutState["waitToBegin"] = 0] = "waitToBegin";
    WorkoutState[WorkoutState["workoutRow"] = 1] = "workoutRow";
    WorkoutState[WorkoutState["countDownPause"] = 2] = "countDownPause";
    WorkoutState[WorkoutState["intervalRest"] = 3] = "intervalRest";
    WorkoutState[WorkoutState["intervalWorktime"] = 4] = "intervalWorktime";
    WorkoutState[WorkoutState["intervalWorkDistance"] = 5] = "intervalWorkDistance";
    WorkoutState[WorkoutState["intervalRestEndToWorkTime"] = 6] = "intervalRestEndToWorkTime";
    WorkoutState[WorkoutState["intervalRestEndToWorkDistance"] = 7] = "intervalRestEndToWorkDistance";
    WorkoutState[WorkoutState["intervalWorktimeTorest"] = 8] = "intervalWorktimeTorest";
    WorkoutState[WorkoutState["intervalWorkDistanceToEest"] = 9] = "intervalWorkDistanceToEest";
    WorkoutState[WorkoutState["workoutEnd"] = 10] = "workoutEnd";
    WorkoutState[WorkoutState["terminate"] = 11] = "terminate";
    WorkoutState[WorkoutState["workoutLogged"] = 12] = "workoutLogged";
    WorkoutState[WorkoutState["rearm"] = 13] = "rearm";
})(WorkoutState || (exports.WorkoutState = WorkoutState = {}));
//    Rowing State
var RowingState;
(function (RowingState) {
    RowingState[RowingState["inactive"] = 0] = "inactive";
    RowingState[RowingState["active"] = 1] = "active";
})(RowingState || (exports.RowingState = RowingState = {}));
//Stroke State
var StrokeState;
(function (StrokeState) {
    StrokeState[StrokeState["waitingForWheelToReachMinSpeedState"] = 0] = "waitingForWheelToReachMinSpeedState";
    StrokeState[StrokeState["waitingForWheelToAccelerateState"] = 1] = "waitingForWheelToAccelerateState";
    StrokeState[StrokeState["drivingState"] = 2] = "drivingState";
    StrokeState[StrokeState["dwellingAfterDriveState"] = 3] = "dwellingAfterDriveState";
    StrokeState[StrokeState["recoveryState"] = 4] = "recoveryState";
})(StrokeState || (exports.StrokeState = StrokeState = {}));
/**
 * Workout Duration Type, the type byte of setWorkoutDuration, setSplitDuration and getWorkoutDuration.
 * The values are those of the DurationTypes enum in appendix A of the Concept2 CSAFE spec.
 */
var WorkoutDurationType;
(function (WorkoutDurationType) {
    WorkoutDurationType[WorkoutDurationType["time"] = 0] = "time";
    WorkoutDurationType[WorkoutDurationType["calories"] = 64] = "calories";
    /** watt-minutes (older versions of this library used 0x60, which only the setWorkoutDuration table of the spec lists) */
    WorkoutDurationType[WorkoutDurationType["wattMin"] = 192] = "wattMin";
    WorkoutDurationType[WorkoutDurationType["distance"] = 128] = "distance";
    /** @deprecated use wattMin, the spec has no "watts" duration type; 0xC0 is watt-minutes */
    WorkoutDurationType[WorkoutDurationType["watts"] = 192] = "watts";
})(WorkoutDurationType || (exports.WorkoutDurationType = WorkoutDurationType = {}));
var SampleRate;
(function (SampleRate) {
    SampleRate[SampleRate["rate1sec"] = 0] = "rate1sec";
    SampleRate[SampleRate["rate500ms"] = 1] = "rate500ms";
    SampleRate[SampleRate["rate250ms"] = 2] = "rate250ms";
    SampleRate[SampleRate["rate100ms"] = 3] = "rate100ms";
})(SampleRate || (exports.SampleRate = SampleRate = {}));
/**
 * Where PerformanceMonitorBle gets the force curve of the powerCurveEvent from
 */
var PowerCurveSource;
(function (PowerCurveSource) {
    /** ask for the curve with the csafe command getPowerCurve after every drive */
    PowerCurveSource[PowerCurveSource["csafe"] = 0] = "csafe";
    /** the force curve data characteristic (0x003D) of the PM5, which sends the curve after every drive (default) */
    PowerCurveSource[PowerCurveSource["ble"] = 1] = "ble";
})(PowerCurveSource || (exports.PowerCurveSource = PowerCurveSource = {}));
var Program;
(function (Program) {
    Program[Program["Programmed"] = 0] = "Programmed";
    Program[Program["StandardList1"] = 1] = "StandardList1";
    Program[Program["StandardList2"] = 2] = "StandardList2";
    Program[Program["StandardList3"] = 3] = "StandardList3";
    Program[Program["StandardList4"] = 4] = "StandardList4";
    Program[Program["StandardList5"] = 5] = "StandardList5";
    Program[Program["CustomList1"] = 6] = "CustomList1";
    Program[Program["CustomList2"] = 7] = "CustomList2";
    Program[Program["CustomList3"] = 8] = "CustomList3";
    Program[Program["CustomList4"] = 9] = "CustomList4";
    Program[Program["CustomList5"] = 10] = "CustomList5";
    Program[Program["FavoritesList1"] = 11] = "FavoritesList1";
    Program[Program["FavoritesList2"] = 12] = "FavoritesList2";
    Program[Program["FavoritesList3"] = 13] = "FavoritesList3";
    Program[Program["FavoritesList4"] = 14] = "FavoritesList4";
    Program[Program["FavoritesList5"] = 15] = "FavoritesList5";
})(Program || (exports.Program = Program = {}));
var Unit;
(function (Unit) {
    Unit[Unit["distanceMile"] = 1] = "distanceMile";
    Unit[Unit["distanceMile1"] = 2] = "distanceMile1";
    Unit[Unit["distanceMile2"] = 3] = "distanceMile2";
    Unit[Unit["distanceMile3"] = 4] = "distanceMile3";
    Unit[Unit["distanceFeet"] = 5] = "distanceFeet";
    Unit[Unit["distanceInch"] = 6] = "distanceInch";
    Unit[Unit["weightLbs"] = 7] = "weightLbs";
    Unit[Unit["weightLbs1"] = 8] = "weightLbs1";
    Unit[Unit["distanceFeet10"] = 10] = "distanceFeet10";
    Unit[Unit["speedMilePerHour"] = 16] = "speedMilePerHour";
    Unit[Unit["speedMilePerHour1"] = 17] = "speedMilePerHour1";
    Unit[Unit["speedMilePerHour2"] = 18] = "speedMilePerHour2";
    Unit[Unit["speedFeetPerMinute"] = 19] = "speedFeetPerMinute";
    Unit[Unit["distanceKm"] = 33] = "distanceKm";
    Unit[Unit["distanceKm1"] = 34] = "distanceKm1";
    Unit[Unit["distanceKm2"] = 35] = "distanceKm2";
    Unit[Unit["distanceMeter"] = 36] = "distanceMeter";
    Unit[Unit["distanceMeter1"] = 37] = "distanceMeter1";
    Unit[Unit["distance_cm"] = 38] = "distance_cm";
    Unit[Unit["weightKg"] = 39] = "weightKg";
    Unit[Unit["weightKg1"] = 40] = "weightKg1";
    Unit[Unit["speedKmPerHour"] = 48] = "speedKmPerHour";
    Unit[Unit["speedKmPerHour1"] = 49] = "speedKmPerHour1";
    Unit[Unit["speedKmPerHour2"] = 50] = "speedKmPerHour2";
    Unit[Unit["speedMeterPerMinute"] = 51] = "speedMeterPerMinute";
    Unit[Unit["paceMinutePermile"] = 55] = "paceMinutePermile";
    Unit[Unit["paceMinutePerkm"] = 56] = "paceMinutePerkm";
    Unit[Unit["paceSecondsPerkm"] = 57] = "paceSecondsPerkm";
    Unit[Unit["paceSecondsPermile"] = 58] = "paceSecondsPermile";
    Unit[Unit["distanceFloors"] = 65] = "distanceFloors";
    Unit[Unit["distanceFloors1"] = 66] = "distanceFloors1";
    Unit[Unit["distanceSteps"] = 67] = "distanceSteps";
    Unit[Unit["distanceRevs"] = 68] = "distanceRevs";
    Unit[Unit["distanceStrides"] = 69] = "distanceStrides";
    Unit[Unit["distanceStrokes"] = 70] = "distanceStrokes";
    Unit[Unit["miscBeats"] = 71] = "miscBeats";
    Unit[Unit["energyCalories"] = 72] = "energyCalories";
    Unit[Unit["gradePercent"] = 74] = "gradePercent";
    Unit[Unit["gradePercent2"] = 75] = "gradePercent2";
    Unit[Unit["gradePercent1"] = 76] = "gradePercent1";
    Unit[Unit["cadenceFloorsPerMinute1"] = 79] = "cadenceFloorsPerMinute1";
    Unit[Unit["cadenceFloorsPerMinute"] = 80] = "cadenceFloorsPerMinute";
    Unit[Unit["cadenceStepsPerMinute"] = 81] = "cadenceStepsPerMinute";
    Unit[Unit["cadenceRevsPerMinute"] = 82] = "cadenceRevsPerMinute";
    Unit[Unit["cadenceStridesPerMinute"] = 83] = "cadenceStridesPerMinute";
    Unit[Unit["cadenceStrokesPerMinute"] = 84] = "cadenceStrokesPerMinute";
    Unit[Unit["miscBeatsPerMinute"] = 85] = "miscBeatsPerMinute";
    Unit[Unit["burnCaloriesPerMinute"] = 86] = "burnCaloriesPerMinute";
    Unit[Unit["burnCaloriesPerHour"] = 87] = "burnCaloriesPerHour";
    Unit[Unit["powerWatts"] = 88] = "powerWatts";
    Unit[Unit["energyInchlb"] = 90] = "energyInchlb";
    Unit[Unit["energyFootlb"] = 91] = "energyFootlb";
    Unit[Unit["energyNm"] = 92] = "energyNm";
})(Unit || (exports.Unit = Unit = {}));
