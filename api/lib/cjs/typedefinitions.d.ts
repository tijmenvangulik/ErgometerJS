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
    /** not the number of machine types of the spec (227); kept at 129 for compatibility */
    num = 129,
    staticSimulator = 7,
    staticSkiSimulator = 143,
    /** bike, no arms */
    bike = 192,
    bikeArms = 193,
    bikeNoArms = 194,
    bikeSimulator = 207,
    multiErgRow = 224,
    multiErgSki = 225,
    multiErgBike = 226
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
    fixedWattMinutes = 11,
    fixedCalorieInterval = 12
}
/**
 * Game ID, the values of the Game ID enum in appendix A of the Concept2 CSAFE spec.
 * In AdditionalWorkoutSummaryData2.gameIdentifier it is in the lowest 4 bits (`gameIdentifier & 0x0F`).
 */
export declare enum GameId {
    none = 0,
    fish = 1,
    dart = 2,
    targetBasic = 3,
    targetAdvanced = 4,
    crossTraining = 5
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
/**
 * Data of the C2 rowing general status characteristic (0x0031, 19 bytes), sent by `rowingGeneralStatusEvent`.
 * In multiplexed mode it comes from the multiplexed characteristic with id 0x31.
 * How often the PM sends it is set by `sampleRate` (status sample rate characteristic 0x0034, default 500 ms).
 */
export interface RowingGeneralStatus {
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime: number;
    /** distance of the workout, in meters (sent with 0.1 m resolution) */
    distance: number;
    workoutType: WorkoutType;
    /** changes with where you are in the interval (work, rest ...); use workoutType to know whether the intervals are time or distance intervals */
    intervalType: IntervalType;
    workoutState: WorkoutState;
    rowingState: RowingState;
    strokeState: StrokeState;
    /** total work distance (the value of CSAFE_PM_GET_WORKDISTANCE); the spec gives no unit */
    totalWorkDistance: number;
    /** the programmed workout duration, in the unit of workoutDurationType: milliseconds for time, otherwise as sent by the PM.
     * Not in the spec: its table for this characteristic is cut off after the total work distance. */
    workoutDuration: number;
    /** the type of workoutDuration. Not in the spec (the table is cut off) */
    workoutDurationType: WorkoutDurationType;
    /** the drag factor. Not in the spec (the table is cut off) */
    dragFactor: number;
}
/**
 * Data of the C2 rowing additional status 1 characteristic (0x0032, 17 bytes; multiplexed id 0x32, 19 bytes),
 * sent by `rowingAdditionalStatus1Event`.
 */
export interface RowingAdditionalStatus1 {
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime: number;
    /** speed in m/s (sent with 0.001 m/s resolution). Checked the value but it can not be right, is the doc wrong? */
    speed: number;
    /** stroke rate, in strokes per minute */
    strokeRate: number;
    /** heart rate, in beats per minute; null when there is no valid heart rate (the PM sends 255) */
    heartRate: number;
    /** pace per 500m of the current stroke, in milliseconds (sent with 0.01 s resolution) */
    currentPace: number;
    /** average pace per 500m of the workout, in milliseconds (sent with 0.01 s resolution) */
    averagePace: number;
    /** rest distance; the spec gives no unit */
    restDistance: number;
    /** rest time, in milliseconds (sent with 0.01 s resolution) */
    restTime: number;
    /** average power of the workout (the value of CSAFE_PM_GET_TOTAL_AVG_POWER); only sent in multiplexed mode, otherwise null */
    averagePower: number;
    /** erg machine type; for MultiErg workouts the machine type of the current interval, which may differ from the
     * connected machine. null when the PM does not send it (older firmware) */
    ergMachineType: ErgmachineType;
}
/**
 * Data of the C2 rowing additional status 2 characteristic (0x0033, 20 bytes; multiplexed id 0x33, 18 bytes),
 * sent by `rowingAdditionalStatus2Event`.
 */
export interface RowingAdditionalStatus2 {
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime: number;
    /** the workout interval count */
    intervalCount: number;
    /** average power of the workout (the value of CSAFE_PM_GET_TOTAL_AVG_POWER); null in multiplexed mode, which does not send it */
    averagePower: number;
    /** total calories of the workout */
    totalCalories: number;
    /** average pace per 500m of the current split or interval, in milliseconds (sent with 0.01 s resolution) */
    splitAveragePace: number;
    /** average power of the current split or interval, in watts */
    splitAveragePower: number;
    /** average calories of the current split or interval, in calories per hour
     * (the spec says cals/hr for this characteristic and cals for the multiplexed one) */
    splitAverageCalories: number;
    /** time of the last split, in milliseconds (sent with 0.1 s resolution) */
    lastSplitTime: number;
    /** distance of the last split, in meters */
    lastSplitDistance: number;
}
/**
 * Data of the C2 rowing stroke data characteristic (0x0035, 20 bytes; multiplexed id 0x35, 18 bytes),
 * sent by `rowingStrokeDataEvent` after every stroke.
 */
export interface RowingStrokeData {
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime: number;
    /** distance of the workout, in meters (sent with 0.1 m resolution) */
    distance: number;
    /** drive length, in meters (sent with 0.01 m resolution, max 2.55 m) */
    driveLength: number;
    /** drive time, in milliseconds (sent with 0.01 s resolution, max 2.55 s) */
    driveTime: number;
    /** recovery time of the stroke, in milliseconds (sent with 0.01 s resolution, max 655.35 s) */
    strokeRecoveryTime: number;
    /** distance of the stroke, in meters (sent with 0.01 m resolution, max 655.35 m) */
    strokeDistance: number;
    /** peak drive force, in pounds of force (sent with 0.1 lbs resolution) */
    peakDriveForce: number;
    /** average drive force, in pounds of force (sent with 0.1 lbs resolution) */
    averageDriveForce: number;
    /** work per stroke, in Joules (sent with 0.1 J resolution, max 6553.5 J); null in multiplexed mode,
     * which sends it in RowingAdditionalStrokeData instead */
    workPerStroke: number;
    /** number of strokes of the workout */
    strokeCount: number;
}
/**
 * Data of the C2 rowing additional stroke data characteristic (0x0036, 15 bytes; multiplexed id 0x36, 17 bytes),
 * sent by `rowingAdditionalStrokeDataEvent` after every stroke.
 */
export interface RowingAdditionalStrokeData {
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime: number;
    /** power of the stroke, in watts */
    strokePower: number;
    /** caloric burn rate of the stroke, in calories per hour */
    strokeCalories: number;
    /** number of strokes of the workout */
    strokeCount: number;
    /** projected work time, in milliseconds (sent in whole seconds) */
    projectedWorkTime: number;
    /** projected work distance, in meters */
    projectedWorkDistance: number;
    /** work per stroke, in Joules (sent with 0.1 J resolution); only sent in multiplexed mode, otherwise null
     * (then it is in RowingStrokeData) */
    workPerStroke: number;
}
/**
 * Data of the C2 rowing split/interval data characteristic (0x0037, 18 bytes; multiplexed id 0x37),
 * sent by `rowingSplitIntervalDataEvent` at the end of every split or interval.
 */
export interface RowingSplitIntervalData {
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime: number;
    /** distance of the workout, in meters (sent with 0.1 m resolution) */
    distance: number;
    /** time of the split or interval, in milliseconds (sent with 0.1 s resolution) */
    intervalTime: number;
    /** distance of the split or interval, in meters */
    intervalDistance: number;
    /** rest time of the interval, in milliseconds (sent in whole seconds) */
    intervalRestTime: number;
    /** rest distance of the interval, in meters */
    intervalRestDistance: number;
    /** changes with where you are in the interval (work, rest ...); use the workout type to know whether the intervals are time or distance intervals */
    intervalType: IntervalType;
    /** number of the split or interval */
    intervalNumber: number;
}
/**
 * Data of the C2 rowing additional split/interval data characteristic (0x0038, 19 bytes; multiplexed id 0x38),
 * sent by `rowingAdditionalSplitIntervalDataEvent` at the end of every split or interval.
 */
export interface RowingAdditionalSplitIntervalData {
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime: number;
    /** average stroke rate of the split or interval, in strokes per minute */
    intervalAverageStrokeRate: number;
    /** work heart rate of the split or interval, in beats per minute */
    intervalWorkHeartrate: number;
    /** rest heart rate of the split or interval, in beats per minute */
    intervalRestHeartrate: number;
    /** average pace per 500m of the split or interval, in milliseconds (sent with 0.1 s resolution) */
    intervalAveragePace: number;
    /** total calories of the split or interval */
    intervalTotalCalories: number;
    /** average caloric burn rate of the split or interval, in calories per hour */
    intervalAverageCalories: number;
    /** speed of the split or interval, in m/s (sent with 0.001 m/s resolution) */
    intervalSpeed: number;
    /** power of the split or interval, in watts */
    intervalPower: number;
    /** average drag factor of the split */
    splitAverageDragFactor: number;
    /** number of the split or interval */
    intervalNumber: number;
    /** erg machine type; for MultiErg workouts the machine type of the current interval, which may differ from the
     * connected machine. null when the PM does not send it (older firmware) */
    ergMachineType: ErgmachineType;
}
/**
 * Data of the C2 rowing end of workout summary data characteristic (0x0039, 20 bytes; multiplexed id 0x39, 18 bytes),
 * sent by `workoutSummaryDataEvent` when the workout ends.
 */
export interface WorkoutSummaryData {
    /** date of the log entry, as sent by the PM (2 bytes); the spec does not define the format */
    logEntryDate: number;
    /** time of the log entry, as sent by the PM (2 bytes); the spec does not define the format */
    logEntryTime: number;
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime: number;
    /** distance of the workout, in meters (sent with 0.1 m resolution) */
    distance: number;
    /** average stroke rate, in strokes per minute */
    averageStrokeRate: number;
    /** heart rate at the end of the workout, in beats per minute */
    endingHeartrate: number;
    /** average heart rate, in beats per minute */
    averageHeartrate: number;
    /** lowest heart rate, in beats per minute */
    minHeartrate: number;
    /** highest heart rate, in beats per minute */
    maxHeartrate: number;
    /** average drag factor */
    dragFactorAverage: number;
    /** heart rate after 1 minute of rest, in beats per minute; 0 when not valid. After that minute the PM5 sends
     * the summary again with this value, unless the monitor was turned off or a new workout was started. */
    recoveryHeartRate: number;
    workoutType: WorkoutType;
    /** average pace per 500m, in milliseconds (sent with 0.1 s resolution); null in multiplexed mode, which does not send it
     * (it is in AdditionalWorkoutSummaryData2) */
    averagePace: number;
}
/**
 * Data of the C2 rowing end of workout additional summary data characteristic (0x003A, 19 bytes;
 * multiplexed id 0x3A, 18 bytes), sent by `additionalWorkoutSummaryDataEvent` when the workout ends.
 */
export interface AdditionalWorkoutSummaryData {
    /** date of the log entry, as sent by the PM (2 bytes); the spec does not define the format */
    logEntryDate: number;
    /** time of the log entry, as sent by the PM (2 bytes); the spec does not define the format */
    logEntryTime: number;
    /** type of the split or interval where the workout was ended (use the workout type to know whether the intervals
     * are time or distance intervals); null in multiplexed mode, which does not send it */
    intervalType: IntervalType;
    /** size of the splits or intervals, in meters or seconds */
    intervalSize: number;
    /** number of splits or intervals */
    intervalCount: number;
    /** total calories of the workout */
    totalCalories: number;
    /** power, in watts */
    watts: number;
    /** total rest distance, in meters */
    totalRestDistance: number;
    /** rest time of the intervals, in seconds */
    intervalRestTime: number;
    /** average caloric burn rate, in calories per hour */
    averageCalories: number;
}
/**
 * Data of the C2 rowing end of workout additional summary data 2 (multiplexed id 0x3C, 10 bytes),
 * sent by `additionalWorkoutSummaryData2Event` when the workout ends.
 * Only available when multiplex is true: there is no separate characteristic for it.
 */
export interface AdditionalWorkoutSummaryData2 {
    /** date of the log entry, as sent by the PM (2 bytes); the spec does not define the format */
    logEntryDate: number;
    /** time of the log entry, as sent by the PM (2 bytes); the spec does not define the format */
    logEntryTime: number;
    /** average pace per 500m, in milliseconds (sent with 0.1 s resolution) */
    averagePace: number;
    /** the game identifier / workout verified byte as sent: the lowest 4 bits are the game id
     * (`gameIdentifier & 0x0F`, a GameId), the highest 4 bits the workout verified flag (`gameIdentifier >> 4`) */
    gameIdentifier: number;
    /** the game of the workout: the lowest 4 bits of gameIdentifier */
    gameId: GameId;
    /** the workout verified flag: the highest 4 bits of gameIdentifier. The spec gives no values */
    workoutVerified: number;
    /** score of the game: 1 point per unit for fish and darts, 0.1% per unit for target */
    gameScore: number;
    /** for MultiErg workouts this is one of the MultiErg machine types, which may differ from the connected machine */
    ergMachineType: ErgmachineType;
}
/**
 * Data of the C2 rowing heart rate belt information characteristic (0x003B, 6 bytes; multiplexed id 0x3B),
 * sent by `heartRateBeltInformationEvent` when it changes.
 * The csafe command getExtendedHeartRateMonitor returns the same, and setExtendedHeartRateMonitor pairs a known belt.
 */
export interface HeartRateBeltInformation {
    /** manufacturer id of the belt */
    manufacturerId: number;
    /** device type of the belt */
    deviceType: number;
    /** 4 byte id of the belt */
    beltId: number;
}
