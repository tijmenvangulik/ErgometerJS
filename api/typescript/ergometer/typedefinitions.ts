/**
 * Created by tijmen on 28-12-15.
 */

export const enum RowingSampleRate
{
    rate1sec,
    rate500ms,
    rate250ms,
    rate100ms
}

export const enum ErgmachineType {
    staticD,
    staticC,
    staticA,
    staticB,
    staticE = 5,
    staticDynamic = 8,
    slidesA = 16,
    slidesB,
    slidesC,
    slidesD,
    slidesE,
    slidesDynamic = 32,
    staticDyno = 64,
    staticSki = 128,
    /** not the number of machine types of the spec (227); kept at 129 for compatibility */
    num,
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

//Workout Type
export const enum WorkoutType {
    justRowNoSplits,
    justRowSplits,
    fixedDistanceNoAplits,
    fixedDistanceSplits,
    fixedTimeNoAplits,
    fixedTimeSplits,
    fixedTimeInterval,
    fixedDistanceInterval,
    variableInterval,
    variableUndefinedRestInterval,
    fixedCalorie,
    fixedWattMinutes,
    fixedCalorieInterval
}

/**
 * Game ID, the values of the Game ID enum in appendix A of the Concept2 CSAFE spec.
 * In AdditionalWorkoutSummaryData2.gameIdentifier it is in the lowest 4 bits (`gameIdentifier & 0x0F`).
 */
export const enum GameId {
    none,
    fish,
    dart,
    targetBasic,
    targetAdvanced,
    crossTraining
}
export const enum ScreenType {
    None,
    Workout,
    Race,
    Csave,
    Diagnostic,
    Manufacturing
}

export const enum  ScreenValue {
    None, /**< None value (0). */
    PrepareToRowWorkout, /**< Prepare to workout type (1). */
    TerminateWorkout, /**< Terminate workout type (2). */
    RearmWorkout, /**< Rearm workout type (3). */
    RefreshLogCard, /**< Refresh local copies of logcard structures(4). */
    PrepareToRaceStart, /**< Prepare to race start (5). */
    GoToMainScreen, /**< Goto to main screen (6). */
    LogCardBusyWarning, /**< Log device busy warning (7). */
    LogCardSelectUser, /**< Log device select user (8). */
    ResetRaceParams, /**< Reset race parameters (9). */
    CableTestSlave, /**< Cable test slave indication(10). */
    FishGame, /**< Fish game (11). */
    DisplayParticipantInfo, /**< Display participant info (12). */
    DisplayParticipantInfoConfirm, /**< Display participant info w/ confirmation (13). */
    ChangeDisplayTypeTarget = 20, /**< Display type set to target (20). */
    ChangeDisplayTypeStandard, /**< Display type set to standard (21). */
    ChangeDisplayTypeForceVelocity, /**< Display type set to forcevelocity (22). */
    ChangeDisplayTypePaceBoat, /**< Display type set to Paceboat (23). */
    ChangeDisplayTypePerStroke, /**< Display type set to perstroke (24). */
    ChangeDisplayTypeSimple, /**< Display type set to simple (25). */
    ChangeUnitsTypeTimeMeters = 30, /**< Units type set to timemeters (30). */
    ChangeUnitsTypePace, /**< Units type set to pace (31). */
    ChangeUnitsTypeWatts, /**< Units type set to watts (32). */
    ChangeUnitsTypeCaloricBurnRate, /**< Units type set to caloric burn rate(33). */
    TargetGameBasic, /**< Basic target game (34). */
    TargetGameAdvanced, /**< Advanced target game (35). */
    DartGame, /**< Dart game (36). */
    GoToUsbWaitReady, /**< USB wait ready (37). */
    TachCableTestDisable, /**< Tach cable test disable (38). */
    TachSimDisable, /**< Tach simulator disable (39). */
    TachSimEnableRate1, /**< Tach simulator enable, rate = 1:12 (40). */
    TachSimEnableRate2, /**< Tach simulator enable, rate = 1:35 (41). */
    TachSimEnableRate3, /**< Tach simulator enable, rate = 1:42 (42). */
    TachSimEnableRate4, /**< Tach simulator enable, rate = 3:04 (43). */
    TachSimEnableRate5, /**< Tach simulator enable, rate = 3:14 (44). */
    TachCableTestEnable, /**< Tach cable test enable (45). */
    ChangeUnitsTypeCalories, /**< Units type set to calories(46). */
    ScreenRedraw = 255 /**< Screen redraw (255). */
}

/** screen values for screen type Csave (the CSAFE screen type), spec OBJ_SCREENVALUECSAFE_T */
export const enum ScreenValueCsafe {
    None = 0,
    UserId = 1,               /**< Enter user ID (1). */
    PrepareToRowWorkout = 2,  /**< Prepare to workout (2). */
    GoToMainScreen = 3,       /**< Goto to main screen (3). */
    Custom = 4,               /**< Goto custom screen (4), shows the text of setDisplayString. */
    RaceChannelOpen = 250,
    RaceChannelClose = 251,
    ScreenRedraw = 255
}
//Interval Type
export const enum IntervalType {
    time,
    distance,
    rest,
    timertUndefined,
    distanceRestUndefined,
    restUndefined,
    calories,
    calRestUndefined,
    wattMinute,
    wattMinuteRestUndefined,
    none = 255
}

// Workout State
export const enum WorkoutState
{
    waitToBegin,
    workoutRow,
    countDownPause,
    intervalRest,
    intervalWorktime,
    intervalWorkDistance,
    intervalRestEndToWorkTime,
    intervalRestEndToWorkDistance,
    intervalWorktimeTorest,
    intervalWorkDistanceToEest,
    workoutEnd,
    terminate,
    workoutLogged,
    rearm
}
//    Rowing State
export const enum RowingState
{   inactive,
active
}
//Stroke State
export const enum StrokeState {
    waitingForWheelToReachMinSpeedState,
    waitingForWheelToAccelerateState,
    drivingState,
    dwellingAfterDriveState,
    recoveryState
}
/**
 * Workout Duration Type, the type byte of setWorkoutDuration, setSplitDuration and getWorkoutDuration.
 * The values are those of the DurationTypes enum in appendix A of the Concept2 CSAFE spec.
 */
export const enum WorkoutDurationType {
    time = 0,
    calories = 0x40,
    /** watt-minutes (older versions of this library used 0x60, which only the setWorkoutDuration table of the spec lists) */
    wattMin = 0xC0,
    distance = 0x80,
    /** @deprecated use wattMin, the spec has no "watts" duration type; 0xC0 is watt-minutes */
    watts = 0xC0
}
export const enum SampleRate {
    rate1sec,
    rate500ms, //default
    rate250ms,
    rate100ms
}
/**
 * Where PerformanceMonitorBle gets the force curve of the powerCurveEvent from
 */
export const enum PowerCurveSource {
    /** ask for the curve with the csafe command getPowerCurve after every drive */
    csafe,
    /** the force curve data characteristic (0x003D) of the PM5, which sends the curve after every drive (default) */
    ble
}
export const enum Program {
    Programmed,
    StandardList1,
    StandardList2,
    StandardList3,
    StandardList4,
    StandardList5,
    CustomList1,
    CustomList2,
    CustomList3,
    CustomList4,
    CustomList5,
    FavoritesList1,
    FavoritesList2,
    FavoritesList3,
    FavoritesList4,
    FavoritesList5,
}
export  const enum Unit {
    distanceMile             =0x01,
    distanceMile1             =0x02,
    distanceMile2             =0x03,
    distanceMile3             =0x04,
    distanceFeet             =0x05,
    distanceInch             =0x06,
    weightLbs                =0x07,
    weightLbs1                =0x08,
    distanceFeet10           	=0x0a,
    speedMilePerHour          =0x10,
    speedMilePerHour1          =0x11,
    speedMilePerHour2          =0x12,
    speedFeetPerMinute        =0x13,
    distanceKm               =0x21,
    distanceKm1               =0x22,
    distanceKm2               =0x23,
    distanceMeter            =0x24,
    distanceMeter1            =0x25,
    distance_cm               =0x26,
    weightKg                 =0x27,
    weightKg1                 =0x28,
    speedKmPerHour            =0x30,
    speedKmPerHour1            =0x31,
    speedKmPerHour2            =0x32,
    speedMeterPerMinute       =0x33,
    paceMinutePermile        =0x37,
    paceMinutePerkm          =0x38,
    paceSecondsPerkm         =0x39,
    paceSecondsPermile       =0x3a,
    distanceFloors           =0x41,
    distanceFloors1           =0x42,
    distanceSteps            =0x43,
    distanceRevs             =0x44,
    distanceStrides          =0x45,
    distanceStrokes          =0x46,
    miscBeats                =0x47,
    energyCalories           =0x48,
    gradePercent             =0x4a,
    gradePercent2             =0x4b,
    gradePercent1             =0x4c,
    cadenceFloorsPerMinute1   =0x4f,
    cadenceFloorsPerMinute   =0x50,
    cadenceStepsPerMinute    =0x51,
    cadenceRevsPerMinute     =0x52,
    cadenceStridesPerMinute  =0x53,
    cadenceStrokesPerMinute  =0x54,
    miscBeatsPerMinute       =0x55,
    burnCaloriesPerMinute    =0x56,
    burnCaloriesPerHour      =0x57,
    powerWatts               =0x58,
    energyInchlb             =0x5a,
    energyFootlb             =0x5b,
    energyNm                 =0x5c
}
/**
 * Data of the C2 rowing general status characteristic (0x0031, 19 bytes), sent by `rowingGeneralStatusEvent`.
 * In multiplexed mode it comes from the multiplexed characteristic with id 0x31.
 * How often the PM sends it is set by `sampleRate` (status sample rate characteristic 0x0034, default 500 ms).
 */
export interface RowingGeneralStatus {
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime : number;
    /** distance of the workout, in meters (sent with 0.1 m resolution) */
    distance : number;
    workoutType : WorkoutType;
    /** changes with where you are in the interval (work, rest ...); use workoutType to know whether the intervals are time or distance intervals */
    intervalType : IntervalType;
    workoutState: WorkoutState;
    rowingState: RowingState;
    strokeState: StrokeState;
    /** total work distance (the value of CSAFE_PM_GET_WORKDISTANCE); the spec gives no unit */
    totalWorkDistance: number;
    /** the programmed workout duration, in the unit of workoutDurationType: milliseconds for time, otherwise as sent by the PM.
     * Not in the spec: its table for this characteristic is cut off after the total work distance. */
    workoutDuration: number;
    /** the type of workoutDuration. Not in the spec (the table is cut off) */
    workoutDurationType : WorkoutDurationType;
    /** the drag factor. Not in the spec (the table is cut off) */
    dragFactor : number;
}
/**
 * Data of the C2 rowing additional status 1 characteristic (0x0032, 17 bytes; multiplexed id 0x32, 19 bytes),
 * sent by `rowingAdditionalStatus1Event`.
 */
export interface RowingAdditionalStatus1 {
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime : number;
    /** speed in m/s (sent with 0.001 m/s resolution). Checked the value but it can not be right, is the doc wrong? */
    speed : number;
    /** stroke rate, in strokes per minute */
    strokeRate : number;
    /** heart rate, in beats per minute; null when there is no valid heart rate (the PM sends 255) */
    heartRate : number;
    /** pace per 500m of the current stroke, in milliseconds (sent with 0.01 s resolution) */
    currentPace : number;
    /** average pace per 500m of the workout, in milliseconds (sent with 0.01 s resolution) */
    averagePace : number;
    /** rest distance; the spec gives no unit */
    restDistance : number;
    /** rest time, in milliseconds (sent with 0.01 s resolution) */
    restTime : number;
    /** average power of the workout (the value of CSAFE_PM_GET_TOTAL_AVG_POWER); only sent in multiplexed mode, otherwise null */
    averagePower : number;
    /** erg machine type; for MultiErg workouts the machine type of the current interval, which may differ from the
     * connected machine. null when the PM does not send it (older firmware) */
    ergMachineType : ErgmachineType;
}
/**
 * Data of the C2 rowing additional status 2 characteristic (0x0033, 20 bytes; multiplexed id 0x33, 18 bytes),
 * sent by `rowingAdditionalStatus2Event`.
 */
export interface RowingAdditionalStatus2 {
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime : number;
    /** the workout interval count */
    intervalCount : number;
    /** average power of the workout (the value of CSAFE_PM_GET_TOTAL_AVG_POWER); null in multiplexed mode, which does not send it */
    averagePower : number;
    /** total calories of the workout */
    totalCalories : number;
    /** average pace per 500m of the current split or interval, in milliseconds (sent with 0.01 s resolution) */
    splitAveragePace : number;
    /** average power of the current split or interval, in watts */
    splitAveragePower: number;
    /** average calories of the current split or interval, in calories per hour
     * (the spec says cals/hr for this characteristic and cals for the multiplexed one) */
    splitAverageCalories : number;
    /** time of the last split, in milliseconds (sent with 0.1 s resolution) */
    lastSplitTime : number;
    /** distance of the last split, in meters */
    lastSplitDistance : number;
}
/**
 * Data of the C2 rowing stroke data characteristic (0x0035, 20 bytes; multiplexed id 0x35, 18 bytes),
 * sent by `rowingStrokeDataEvent` after every stroke.
 */
export interface RowingStrokeData {
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime : number;
    /** distance of the workout, in meters (sent with 0.1 m resolution) */
    distance : number;
    /** drive length, in meters (sent with 0.01 m resolution, max 2.55 m) */
    driveLength : number;
    /** drive time, in milliseconds (sent with 0.01 s resolution, max 2.55 s) */
    driveTime : number;
    /** recovery time of the stroke, in milliseconds (sent with 0.01 s resolution, max 655.35 s) */
    strokeRecoveryTime : number;
    /** distance of the stroke, in meters (sent with 0.01 m resolution, max 655.35 m) */
    strokeDistance : number;
    /** peak drive force, in pounds of force (sent with 0.1 lbs resolution) */
    peakDriveForce : number;
    /** average drive force, in pounds of force (sent with 0.1 lbs resolution) */
    averageDriveForce : number;
    /** work per stroke, in Joules (sent with 0.1 J resolution, max 6553.5 J); null in multiplexed mode,
     * which sends it in RowingAdditionalStrokeData instead */
    workPerStroke : number;
    /** number of strokes of the workout */
    strokeCount : number;
}
/**
 * Data of the C2 rowing additional stroke data characteristic (0x0036, 15 bytes; multiplexed id 0x36, 17 bytes),
 * sent by `rowingAdditionalStrokeDataEvent` after every stroke.
 */
export interface RowingAdditionalStrokeData {
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime : number;
    /** power of the stroke, in watts */
    strokePower : number;
    /** caloric burn rate of the stroke, in calories per hour */
    strokeCalories : number;
    /** number of strokes of the workout */
    strokeCount : number;
    /** projected work time, in milliseconds (sent in whole seconds) */
    projectedWorkTime : number;
    /** projected work distance, in meters */
    projectedWorkDistance : number;
    /** work per stroke, in Joules (sent with 0.1 J resolution); only sent in multiplexed mode, otherwise null
     * (then it is in RowingStrokeData) */
    workPerStroke : number;
}
/**
 * Data of the C2 rowing split/interval data characteristic (0x0037, 18 bytes; multiplexed id 0x37),
 * sent by `rowingSplitIntervalDataEvent` at the end of every split or interval.
 */
export interface RowingSplitIntervalData {
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime : number;
    /** distance of the workout, in meters (sent with 0.1 m resolution) */
    distance : number;
    /** time of the split or interval, in milliseconds (sent with 0.1 s resolution) */
    intervalTime : number;
    /** distance of the split or interval, in meters */
    intervalDistance : number;
    /** rest time of the interval, in milliseconds (sent in whole seconds) */
    intervalRestTime : number;
    /** rest distance of the interval, in meters */
    intervalRestDistance : number;
    /** changes with where you are in the interval (work, rest ...); use the workout type to know whether the intervals are time or distance intervals */
    intervalType : IntervalType;
    /** number of the split or interval */
    intervalNumber : number;
}
/**
 * Data of the C2 rowing additional split/interval data characteristic (0x0038, 19 bytes; multiplexed id 0x38),
 * sent by `rowingAdditionalSplitIntervalDataEvent` at the end of every split or interval.
 */
export interface RowingAdditionalSplitIntervalData {
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime : number;
    /** average stroke rate of the split or interval, in strokes per minute */
    intervalAverageStrokeRate : number;
    /** work heart rate of the split or interval, in beats per minute */
    intervalWorkHeartrate : number;
    /** rest heart rate of the split or interval, in beats per minute */
    intervalRestHeartrate : number;
    /** average pace per 500m of the split or interval, in milliseconds (sent with 0.1 s resolution) */
    intervalAveragePace : number;
    /** total calories of the split or interval */
    intervalTotalCalories : number;
    /** average caloric burn rate of the split or interval, in calories per hour */
    intervalAverageCalories:number;
    /** speed of the split or interval, in m/s (sent with 0.001 m/s resolution) */
    intervalSpeed : number;
    /** power of the split or interval, in watts */
    intervalPower : number;
    /** average drag factor of the split */
    splitAverageDragFactor : number;
    /** number of the split or interval */
    intervalNumber : number;
    /** erg machine type; for MultiErg workouts the machine type of the current interval, which may differ from the
     * connected machine. null when the PM does not send it (older firmware) */
    ergMachineType : ErgmachineType;
}
/**
 * Data of the C2 rowing end of workout summary data characteristic (0x0039, 20 bytes; multiplexed id 0x39, 18 bytes),
 * sent by `workoutSummaryDataEvent` when the workout ends.
 */
export interface WorkoutSummaryData {
    /** date of the log entry, as sent by the PM (2 bytes); the spec does not define the format */
    logEntryDate : number;
    /** time of the log entry, as sent by the PM (2 bytes); the spec does not define the format */
    logEntryTime : number;
    /** elapsed time of the workout, in milliseconds (sent with 0.01 s resolution) */
    elapsedTime : number;
    /** distance of the workout, in meters (sent with 0.1 m resolution) */
    distance : number;
    /** average stroke rate, in strokes per minute */
    averageStrokeRate : number;
    /** heart rate at the end of the workout, in beats per minute */
    endingHeartrate : number;
    /** average heart rate, in beats per minute */
    averageHeartrate : number;
    /** lowest heart rate, in beats per minute */
    minHeartrate : number;
    /** highest heart rate, in beats per minute */
    maxHeartrate : number;
    /** average drag factor */
    dragFactorAverage : number;
    /** heart rate after 1 minute of rest, in beats per minute; 0 when not valid. After that minute the PM5 sends
     * the summary again with this value, unless the monitor was turned off or a new workout was started. */
    recoveryHeartRate : number;
    workoutType  : WorkoutType;
    /** average pace per 500m, in milliseconds (sent with 0.1 s resolution); null in multiplexed mode, which does not send it
     * (it is in AdditionalWorkoutSummaryData2) */
    averagePace : number;
}
/**
 * Data of the C2 rowing end of workout additional summary data characteristic (0x003A, 19 bytes;
 * multiplexed id 0x3A, 18 bytes), sent by `additionalWorkoutSummaryDataEvent` when the workout ends.
 */
export interface AdditionalWorkoutSummaryData {
    /** date of the log entry, as sent by the PM (2 bytes); the spec does not define the format */
    logEntryDate : number;
    /** time of the log entry, as sent by the PM (2 bytes); the spec does not define the format */
    logEntryTime : number;
    /** type of the split or interval where the workout was ended (use the workout type to know whether the intervals
     * are time or distance intervals); null in multiplexed mode, which does not send it */
    intervalType : IntervalType;
    /** size of the splits or intervals, in meters or seconds */
    intervalSize: number;
    /** number of splits or intervals */
    intervalCount: number;
    /** total calories of the workout */
    totalCalories: number;
    /** power, in watts */
    watts : number;
    /** total rest distance, in meters */
    totalRestDistance : number;
    /** rest time of the intervals, in seconds */
    intervalRestTime : number;
    /** average caloric burn rate, in calories per hour */
    averageCalories : number;
}

/**
 * Data of the C2 rowing end of workout additional summary data 2 (multiplexed id 0x3C, 10 bytes),
 * sent by `additionalWorkoutSummaryData2Event` when the workout ends.
 * Only available when multiplex is true: there is no separate characteristic for it.
 */
export interface AdditionalWorkoutSummaryData2 {
    /** date of the log entry, as sent by the PM (2 bytes); the spec does not define the format */
    logEntryDate : number;
    /** time of the log entry, as sent by the PM (2 bytes); the spec does not define the format */
    logEntryTime : number;
    /** average pace per 500m, in milliseconds (sent with 0.1 s resolution) */
    averagePace : number;
    /** the game identifier / workout verified byte as sent: the lowest 4 bits are the game id
     * (`gameIdentifier & 0x0F`, a GameId), the highest 4 bits the workout verified flag (`gameIdentifier >> 4`) */
    gameIdentifier : number;
    /** the game of the workout: the lowest 4 bits of gameIdentifier */
    gameId : GameId;
    /** the workout verified flag: the highest 4 bits of gameIdentifier. The spec gives no values */
    workoutVerified : number;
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
    manufacturerId : number;
    /** device type of the belt */
    deviceType: number;
    /** 4 byte id of the belt */
    beltId : number;
}
