/**
 * Created by tijmen on 28-12-15.
 */
export declare enum RowingSampleRate {
    rate1sec = 0,
    rate500ms = 1,
    rate250ms = 2,
    rate100ms = 3
}
export declare enum ErgmachineType {
    staticD = 0,
    staticC = 1,
    staticA = 2,
    staticB = 3,
    staticE = 5,
    staticDynamic = 8,
    slidesA = 16,
    slidesB = 17,
    slidesC = 18,
    slidesD = 19,
    slidesE = 20,
    slidesDynamic = 32,
    staticDyno = 64,
    staticSki = 128,
    num = 129
}
export declare enum WorkoutType {
    justRowNoSplits = 0,
    justRowSplits = 1,
    fixedDistanceNoAplits = 2,
    fixedDistanceSplits = 3,
    fixedTimeNoAplits = 4,
    fixedTimeSplits = 5,
    fixedTimeInterval = 6,
    fixedDistanceInterval = 7,
    variableInterval = 8,
    variableUndefinedRestInterval = 9,
    fixedCalorie = 10,
    fixedWattMinutes = 11
}
export declare enum ScreenType {
    None = 0,
    Workout = 1,
    Race = 2,
    Csave = 3,
    Diagnostic = 4,
    Manufacturing = 5
}
export declare enum ScreenValue {
    None = /**< None value (0). */ 0,/**< None value (0). */
    PrepareToRowWorkout = /**< Prepare to workout type (1). */ 1,/**< Prepare to workout type (1). */
    TerminateWorkout = /**< Terminate workout type (2). */ 2,/**< Terminate workout type (2). */
    RearmWorkout = /**< Rearm workout type (3). */ 3,/**< Rearm workout type (3). */
    RefreshLogCard = /**< Refresh local copies of logcard structures(4). */ 4,/**< Refresh local copies of logcard structures(4). */
    PrepareToRaceStart = /**< Prepare to race start (5). */ 5,/**< Prepare to race start (5). */
    GoToMainScreen = /**< Goto to main screen (6). */ 6,/**< Goto to main screen (6). */
    LogCardBusyWarning = /**< Log device busy warning (7). */ 7,/**< Log device busy warning (7). */
    LogCardSelectUser = /**< Log device select user (8). */ 8,/**< Log device select user (8). */
    ResetRaceParams = /**< Reset race parameters (9). */ 9,/**< Reset race parameters (9). */
    CableTestSlave = /**< Cable test slave indication(10). */ 10,/**< Cable test slave indication(10). */
    FishGame = /**< Fish game (11). */ 11,/**< Fish game (11). */
    DisplayParticipantInfo = /**< Display participant info (12). */ 12,/**< Display participant info (12). */
    DisplayParticipantInfoConfirm = /**< Display participant info w/ confirmation (13). */ 13,/**< Display participant info w/ confirmation (13). */
    ChangeDisplayTypeTarget = 20,/**< Display type set to target (20). */
    ChangeDisplayTypeStandard = /**< Display type set to standard (21). */ 21,/**< Display type set to standard (21). */
    ChangeDisplayTypeForceVelocity = /**< Display type set to forcevelocity (22). */ 22,/**< Display type set to forcevelocity (22). */
    ChangeDisplayTypePaceBoat = /**< Display type set to Paceboat (23). */ 23,/**< Display type set to Paceboat (23). */
    ChangeDisplayTypePerStroke = /**< Display type set to perstroke (24). */ 24,/**< Display type set to perstroke (24). */
    ChangeDisplayTypeSimple = /**< Display type set to simple (25). */ 25,/**< Display type set to simple (25). */
    ChangeUnitsTypeTimeMeters = 30,/**< Units type set to timemeters (30). */
    ChangeUnitsTypePace = /**< Units type set to pace (31). */ 31,/**< Units type set to pace (31). */
    ChangeUnitsTypeWatts = /**< Units type set to watts (32). */ 32,/**< Units type set to watts (32). */
    ChangeUnitsTypeCaloricBurnRate = /**< Units type set to caloric burn rate(33). */ 33,/**< Units type set to caloric burn rate(33). */
    TargetGameBasic = /**< Basic target game (34). */ 34,/**< Basic target game (34). */
    TargetGameAdvanced = /**< Advanced target game (35). */ 35,/**< Advanced target game (35). */
    DartGame = /**< Dart game (36). */ 36,/**< Dart game (36). */
    GoToUsbWaitReady = /**< USB wait ready (37). */ 37,/**< USB wait ready (37). */
    TachCableTestDisable = /**< Tach cable test disable (38). */ 38,/**< Tach cable test disable (38). */
    TachSimDisable = /**< Tach simulator disable (39). */ 39,/**< Tach simulator disable (39). */
    TachSimEnableRate1 = /**< Tach simulator enable, rate = 1:12 (40). */ 40,/**< Tach simulator enable, rate = 1:12 (40). */
    TachSimEnableRate2 = /**< Tach simulator enable, rate = 1:35 (41). */ 41,/**< Tach simulator enable, rate = 1:35 (41). */
    TachSimEnableRate3 = /**< Tach simulator enable, rate = 1:42 (42). */ 42,/**< Tach simulator enable, rate = 1:42 (42). */
    TachSimEnableRate4 = /**< Tach simulator enable, rate = 3:04 (43). */ 43,/**< Tach simulator enable, rate = 3:04 (43). */
    TachSimEnableRate5 = /**< Tach simulator enable, rate = 3:14 (44). */ 44,/**< Tach simulator enable, rate = 3:14 (44). */
    TachCableTestEnable = /**< Tach cable test enable (45). */ 45,/**< Tach cable test enable (45). */
    ChangeUnitsTypeCalories = /**< Units type set to calories(46). */ 46,/**< Units type set to calories(46). */
    ScreenRedraw = 255 /**< Screen redraw (255). */
}
/** screen values for screen type Csave (the CSAFE screen type), spec OBJ_SCREENVALUECSAFE_T */
export declare enum ScreenValueCsafe {
    None = 0,
    UserId = 1,/**< Enter user ID (1). */
    PrepareToRowWorkout = 2,/**< Prepare to workout (2). */
    GoToMainScreen = 3,/**< Goto to main screen (3). */
    Custom = 4,/**< Goto custom screen (4), shows the text of setDisplayString. */
    RaceChannelOpen = 250,
    RaceChannelClose = 251,
    ScreenRedraw = 255
}
export declare enum IntervalType {
    time = 0,
    distance = 1,
    rest = 2,
    timertUndefined = 3,
    distanceRestUndefined = 4,
    restUndefined = 5,
    calories = 6,
    calRestUndefined = 7,
    wattMinute = 8,
    wattMinuteRestUndefined = 9,
    none = 255
}
export declare enum WorkoutState {
    waitToBegin = 0,
    workoutRow = 1,
    countDownPause = 2,
    intervalRest = 3,
    intervalWorktime = 4,
    intervalWorkDistance = 5,
    intervalRestEndToWorkTime = 6,
    intervalRestEndToWorkDistance = 7,
    intervalWorktimeTorest = 8,
    intervalWorkDistanceToEest = 9,
    workoutEnd = 10,
    terminate = 11,
    workoutLogged = 12,
    rearm = 13
}
export declare enum RowingState {
    inactive = 0,
    active = 1
}
export declare enum StrokeState {
    waitingForWheelToReachMinSpeedState = 0,
    waitingForWheelToAccelerateState = 1,
    drivingState = 2,
    dwellingAfterDriveState = 3,
    recoveryState = 4
}
/**
 * Workout Duration Type, the type byte of setWorkoutDuration, setSplitDuration and getWorkoutDuration.
 * The values are those of the DurationTypes enum in appendix A of the Concept2 CSAFE spec.
 */
export declare enum WorkoutDurationType {
    time = 0,
    calories = 64,
    /** watt-minutes (older versions of this library used 0x60, which only the setWorkoutDuration table of the spec lists) */
    wattMin = 192,
    distance = 128,
    /** @deprecated use wattMin, the spec has no "watts" duration type; 0xC0 is watt-minutes */
    watts = 192
}
export declare enum SampleRate {
    rate1sec = 0,
    rate500ms = 1,//default
    rate250ms = 2,
    rate100ms = 3
}
/**
 * Where PerformanceMonitorBle gets the force curve of the powerCurveEvent from
 */
export declare enum PowerCurveSource {
    /** ask for the curve with the csafe command getPowerCurve after every drive */
    csafe = 0,
    /** the force curve data characteristic (0x003D) of the PM5, which sends the curve after every drive (default) */
    ble = 1
}
export declare enum Program {
    Programmed = 0,
    StandardList1 = 1,
    StandardList2 = 2,
    StandardList3 = 3,
    StandardList4 = 4,
    StandardList5 = 5,
    CustomList1 = 6,
    CustomList2 = 7,
    CustomList3 = 8,
    CustomList4 = 9,
    CustomList5 = 10,
    FavoritesList1 = 11,
    FavoritesList2 = 12,
    FavoritesList3 = 13,
    FavoritesList4 = 14,
    FavoritesList5 = 15
}
export declare enum Unit {
    distanceMile = 1,
    distanceMile1 = 2,
    distanceMile2 = 3,
    distanceMile3 = 4,
    distanceFeet = 5,
    distanceInch = 6,
    weightLbs = 7,
    weightLbs1 = 8,
    distanceFeet10 = 10,
    speedMilePerHour = 16,
    speedMilePerHour1 = 17,
    speedMilePerHour2 = 18,
    speedFeetPerMinute = 19,
    distanceKm = 33,
    distanceKm1 = 34,
    distanceKm2 = 35,
    distanceMeter = 36,
    distanceMeter1 = 37,
    distance_cm = 38,
    weightKg = 39,
    weightKg1 = 40,
    speedKmPerHour = 48,
    speedKmPerHour1 = 49,
    speedKmPerHour2 = 50,
    speedMeterPerMinute = 51,
    paceMinutePermile = 55,
    paceMinutePerkm = 56,
    paceSecondsPerkm = 57,
    paceSecondsPermile = 58,
    distanceFloors = 65,
    distanceFloors1 = 66,
    distanceSteps = 67,
    distanceRevs = 68,
    distanceStrides = 69,
    distanceStrokes = 70,
    miscBeats = 71,
    energyCalories = 72,
    gradePercent = 74,
    gradePercent2 = 75,
    gradePercent1 = 76,
    cadenceFloorsPerMinute1 = 79,
    cadenceFloorsPerMinute = 80,
    cadenceStepsPerMinute = 81,
    cadenceRevsPerMinute = 82,
    cadenceStridesPerMinute = 83,
    cadenceStrokesPerMinute = 84,
    miscBeatsPerMinute = 85,
    burnCaloriesPerMinute = 86,
    burnCaloriesPerHour = 87,
    powerWatts = 88,
    energyInchlb = 90,
    energyFootlb = 91,
    energyNm = 92
}
export interface RowingGeneralStatus {
    elapsedTime: number;
    distance: number;
    workoutType: WorkoutType;
    intervalType: IntervalType;
    workoutState: WorkoutState;
    rowingState: RowingState;
    strokeState: StrokeState;
    totalWorkDistance: number;
    workoutDuration: number;
    workoutDurationType: WorkoutDurationType;
    dragFactor: number;
}
export interface RowingAdditionalStatus1 {
    elapsedTime: number;
    speed: number;
    strokeRate: number;
    heartRate: number;
    currentPace: number;
    averagePace: number;
    restDistance: number;
    restTime: number;
    averagePower: number;
}
export interface RowingAdditionalStatus2 {
    elapsedTime: number;
    intervalCount: number;
    averagePower: number;
    totalCalories: number;
    splitAveragePace: number;
    splitAveragePower: number;
    splitAverageCalories: number;
    lastSplitTime: number;
    lastSplitDistance: number;
}
export interface RowingStrokeData {
    elapsedTime: number;
    distance: number;
    driveLength: number;
    driveTime: number;
    strokeRecoveryTime: number;
    strokeDistance: number;
    peakDriveForce: number;
    averageDriveForce: number;
    workPerStroke: number;
    strokeCount: number;
}
export interface RowingAdditionalStrokeData {
    elapsedTime: number;
    strokePower: number;
    strokeCalories: number;
    strokeCount: number;
    projectedWorkTime: number;
    projectedWorkDistance: number;
    workPerStroke: number;
}
export interface RowingSplitIntervalData {
    elapsedTime: number;
    distance: number;
    intervalTime: number;
    intervalDistance: number;
    intervalRestTime: number;
    intervalRestDistance: number;
    intervalType: IntervalType;
    intervalNumber: number;
}
export interface RowingAdditionalSplitIntervalData {
    elapsedTime: number;
    intervalAverageStrokeRate: number;
    intervalWorkHeartrate: number;
    intervalRestHeartrate: number;
    intervalAveragePace: number;
    intervalTotalCalories: number;
    intervalAverageCalories: number;
    intervalSpeed: number;
    intervalPower: number;
    splitAverageDragFactor: number;
    intervalNumber: number;
}
export interface WorkoutSummaryData {
    logEntryDate: number;
    logEntryTime: number;
    elapsedTime: number;
    distance: number;
    averageStrokeRate: number;
    endingHeartrate: number;
    averageHeartrate: number;
    minHeartrate: number;
    maxHeartrate: number;
    dragFactorAverage: number;
    recoveryHeartRate: number;
    workoutType: WorkoutType;
    averagePace: number;
}
export interface AdditionalWorkoutSummaryData {
    logEntryDate: number;
    logEntryTime: number;
    intervalType: IntervalType;
    intervalSize: number;
    intervalCount: number;
    totalCalories: number;
    watts: number;
    totalRestDistance: number;
    intervalRestTime: number;
    averageCalories: number;
}
export interface AdditionalWorkoutSummaryData2 {
    logEntryDate: number;
    logEntryTime: number;
    averagePace: number;
    gameIdentifier: number;
    gameScore: number;
    ergMachineType: ErgmachineType;
}
export interface HeartRateBeltInformation {
    manufacturerId: number;
    deviceType: number;
    beltId: number;
}
