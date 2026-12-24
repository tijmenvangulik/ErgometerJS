declare namespace ergometer {
    /**
     * Created by tijmen on 28-12-15.
     */
    const enum RowingSampleRate {
        rate1sec = 0,
        rate500ms = 1,
        rate250ms = 2,
        rate100ms = 3
    }
    const enum ErgmachineType {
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
    const enum WorkoutType {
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
    const enum GameId {
        none = 0,
        fish = 1,
        dart = 2,
        targetBasic = 3,
        targetAdvanced = 4,
        crossTraining = 5
    }
    const enum ScreenType {
        None = 0,
        Workout = 1,
        Race = 2,
        Csave = 3,
        Diagnostic = 4,
        Manufacturing = 5
    }
    const enum ScreenValue {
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
    const enum ScreenValueCsafe {
        None = 0,
        UserId = 1,/**< Enter user ID (1). */
        PrepareToRowWorkout = 2,/**< Prepare to workout (2). */
        GoToMainScreen = 3,/**< Goto to main screen (3). */
        Custom = 4,/**< Goto custom screen (4), shows the text of setDisplayString. */
        RaceChannelOpen = 250,
        RaceChannelClose = 251,
        ScreenRedraw = 255
    }
    const enum IntervalType {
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
    const enum WorkoutState {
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
    const enum RowingState {
        inactive = 0,
        active = 1
    }
    const enum StrokeState {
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
    const enum WorkoutDurationType {
        time = 0,
        calories = 64,
        /** watt-minutes (older versions of this library used 0x60, which only the setWorkoutDuration table of the spec lists) */
        wattMin = 192,
        distance = 128,
        /** @deprecated use wattMin, the spec has no "watts" duration type; 0xC0 is watt-minutes */
        watts = 192
    }
    const enum SampleRate {
        rate1sec = 0,
        rate500ms = 1,//default
        rate250ms = 2,
        rate100ms = 3
    }
    /**
     * Where PerformanceMonitorBle gets the force curve of the powerCurveEvent from
     */
    const enum PowerCurveSource {
        /** ask for the curve with the csafe command getPowerCurve after every drive */
        csafe = 0,
        /** the force curve data characteristic (0x003D) of the PM5, which sends the curve after every drive (default) */
        ble = 1
    }
    const enum Program {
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
    const enum Unit {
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
    interface RowingGeneralStatus {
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
    interface RowingAdditionalStatus1 {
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
    interface RowingAdditionalStatus2 {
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
    interface RowingStrokeData {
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
    interface RowingAdditionalStrokeData {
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
    interface RowingSplitIntervalData {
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
    interface RowingAdditionalSplitIntervalData {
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
    interface WorkoutSummaryData {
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
    interface AdditionalWorkoutSummaryData {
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
    interface AdditionalWorkoutSummaryData2 {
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
    interface HeartRateBeltInformation {
        /** manufacturer id of the belt */
        manufacturerId: number;
        /** device type of the belt */
        deviceType: number;
        /** 4 byte id of the belt */
        beltId: number;
    }
}
declare namespace ergometer.pubSub {
    /**
     *
     * Created by tijmen on 01-06-15.
     *
     * License:
     *
     * Copyright 2016 Tijmen van Gulik (tijmen@vangulik.org)
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    interface ISubscription {
        (...args: any[]): void;
    }
    interface ISubscriptionItem {
        object: any;
        func: ISubscription;
    }
    interface IDictionary {
        [name: string]: ISubscriptionItem[];
    }
    class PubSub {
        private registry;
        pub(name: string, ...args: any[]): void;
        pubASync(name: string, ...args: any[]): void;
        sub(applyObject: any, name: string, fn: ISubscription): void;
        unsub(name: string, fn: ISubscription): void;
        subscribeCount(name: string): number;
    }
    interface ISubscriptionChanged {
        (sender: any, count: number): void;
    }
    class Event<T extends ISubscription> {
        protected _subscribed: ISubscriptionItem[];
        protected _subScriptionChangedEvent: ISubscriptionChanged;
        protected doChangedEvent(): void;
        protected findSubscription(applyObject: any, event: T): ISubscriptionItem;
        sub(applyObject: any, event: T): void;
        unsub(event: T): void;
        protected doPub(args: any[]): void;
        get pub(): T;
        get pubAsync(): T;
        get count(): number;
        registerChangedEvent(func: ISubscriptionChanged): void;
    }
}
declare namespace ergometer {
    interface ErrorHandler {
        (e: any): void;
    }
    enum LogLevel {
        error = 0,
        info = 1,
        debug = 2,
        trace = 3
    }
    interface LogEvent extends pubSub.ISubscription {
        (text: string, logLevel: LogLevel): void;
    }
    enum MonitorConnectionState {
        inactive = 0,
        deviceReady = 1,
        scanning = 2,
        connecting = 3,
        connected = 4,
        servicesFound = 5,
        readyForCommunication = 6
    }
    interface ConnectionStateChangedEvent extends pubSub.ISubscription {
        (oldState: MonitorConnectionState, newState: MonitorConnectionState): void;
    }
    class MonitorBase {
        private _logEvent;
        private _logLevel;
        private _connectionStateChangedEvent;
        protected _connectionState: MonitorConnectionState;
        /**
        * By default it the logEvent will return errors if you want more debug change the log level
        * @returns {LogLevel}
        */
        get logEvent(): pubSub.Event<LogEvent>;
        constructor();
        protected initialize(): void;
        get logLevel(): LogLevel;
        /**
         * By default it the logEvent will return errors if you want more debug change the log level
         * @param value
         */
        set logLevel(value: LogLevel);
        disconnect(): void;
        /**
         * read the current connection state
         * @returns {MonitorConnectionState}
         */
        get connectionState(): MonitorConnectionState;
        protected connected(): void;
        /**
         * event which is called when the connection state is changed. For example this way you
         * can check if the device is disconnected.
         * connect to the using .sub(this,myFunction)
         * @returns {pubSub.Event<ConnectionStateChangedEvent>}
         */
        get connectionStateChangedEvent(): pubSub.Event<ConnectionStateChangedEvent>;
        debugInfo(info: string): void;
        /**
         *
         * @param info
         */
        showInfo(info: string): void;
        /**
         * Print debug info to console and application UI.
         * @param info
         */
        traceInfo(info: string): void;
        /**
         * call the global error hander and call the optional error handler if given
         * @param error
         */
        handleError(error: string, errorFn?: ErrorHandler): void;
        /**
         * Get an error function which adds the errorDescription to the error ,cals the global and an optional local funcion
         * @param errorDescription
         * @param errorFn
         */
        getErrorHandlerFunc(errorDescription: string, errorFn?: ErrorHandler): ErrorHandler;
        protected beforeConnected(): void;
        /**
         *
         * @param value
         */
        protected changeConnectionState(value: MonitorConnectionState): void;
    }
}
declare namespace ergometer.csafe.defs {
    /**
     * Created by tijmen on 16-01-16.
     *
     * translation of concept 2 csafe.h to typescript version  9/16/08 10:51a
     */
    const EXT_FRAME_START_BYTE = 240;
    const FRAME_START_BYTE = 241;
    const FRAME_END_BYTE = 242;
    const FRAME_STUFF_BYTE = 243;
    const FRAME_MAX_STUFF_OFFSET_BYTE = 3;
    const FRAME_FLG_LEN = 2;
    const EXT_FRAME_ADDR_LEN = 2;
    const FRAME_CHKSUM_LEN = 1;
    const SHORT_CMD_TYPE_MSK = 128;
    const LONG_CMD_HDR_LENGTH = 2;
    const LONG_CMD_BYTE_CNT_OFFSET = 1;
    const RSP_HDR_LENGTH = 2;
    const FRAME_STD_TYPE = 0;
    const FRAME_EXT_TYPE = 1;
    const DESTINATION_ADDR_HOST = 0;
    const DESTINATION_ADDR_ERG_MASTER = 1;
    const DESTINATION_ADDR_BROADCAST = 255;
    const DESTINATION_ADDR_ERG_DEFAULT = 253;
    const FRAME_MAXSIZE = 96;
    const INTERFRAMEGAP_MIN = 50;
    const CMDUPLIST_MAXSIZE = 10;
    const MEMORY_BLOCKSIZE = 64;
    const FORCEPLOT_BLOCKSIZE = 32;
    const HEARTBEAT_BLOCKSIZE = 32;
    const MANUFACTURE_ID = 22;
    const CLASS_ID = 2;
    const MODEL_NUM = 5;
    const UNITS_TYPE = 0;
    const SERIALNUM_DIGITS = 9;
    const HMS_FORMAT_CNT = 3;
    const YMD_FORMAT_CNT = 3;
    const ERRORCODE_FORMAT_CNT = 3;
    const CTRL_CMD_LONG_MIN = 1;
    const CFG_CMD_LONG_MIN = 16;
    const DATA_CMD_LONG_MIN = 32;
    const AUDIO_CMD_LONG_MIN = 64;
    const TEXTCFG_CMD_LONG_MIN = 96;
    const TEXTSTATUS_CMD_LONG_MIN = 101;
    const CAP_CMD_LONG_MIN = 112;
    const PMPROPRIETARY_CMD_LONG_MIN = 118;
    const CTRL_CMD_SHORT_MIN = 128;
    const STATUS_CMD_SHORT_MIN = 145;
    const DATA_CMD_SHORT_MIN = 160;
    const AUDIO_CMD_SHORT_MIN = 192;
    const TEXTCFG_CMD_SHORT_MIN = 224;
    const TEXTSTATUS_CMD_SHORT_MIN = 229;
    const enum SHORT_CTRL_CMDS {
        GETSTATUS_CMD = 128,//CTRL_CMD_SHORT_MIN
        RESET_CMD = 129,// 0x81
        GOIDLE_CMD = 130,// 0x82
        GOHAVEID_CMD = 131,// 0x83
        GOINUSE_CMD = 133,// 0x85
        GOFINISHED_CMD = 134,// 0x86
        GOREADY_CMD = 135,// 0x87
        BADID_CMD = 136,// 0x88
        CTRL_CMD_SHORT_MAX = 137
    }
    const enum SHORT_STATUS_CMDS {
        GETVERSION_CMD = 145,// STATUS_CMD_SHORT_MIN
        GETID_CMD = 146,// 0x92
        GETUNITS_CMD = 147,// 0x93
        GETSERIAL_CMD = 148,// 0x94
        GETLIST_CMD = 152,// 0x98
        GETUTILIZATION_CMD = 153,// 0x99
        GETMOTORCURRENT_CMD = 154,// 0x9A
        GETODOMETER_CMD = 155,// 0x9B
        GETERRORCODE_CMD = 156,// 0x9C
        GETSERVICECODE_CMD = 157,// 0x9D
        GETUSERCFG1_CMD = 158,// 0x9E
        GETUSERCFG2_CMD = 159,// 0x9F
        STATUS_CMD_SHORT_MAX = 160
    }
    const enum SHORT_DATA_CMDS {
        GETTWORK_CMD = 160,// DATA_CMD_SHORT_MIN
        GETHORIZONTAL_CMD = 161,// 0xA1
        GETVERTICAL_CMD = 162,// 0xA2
        GETCALORIES_CMD = 163,// 0xA3
        GETPROGRAM_CMD = 164,// 0xA4
        GETSPEED_CMD = 165,// 0xA5
        GETPACE_CMD = 166,// 0xA6
        GETCADENCE_CMD = 167,// 0xA7
        GETGRADE_CMD = 168,// 0xA8
        GETGEAR_CMD = 169,// 0xA9
        GETUPLIST_CMD = 170,// 0xAA
        GETUSERINFO_CMD = 171,// 0xAB
        GETTORQUE_CMD = 172,// 0xAC
        GETHRCUR_CMD = 176,// 0xB0
        GETHRTZONE_CMD = 178,// 0xB2
        GETMETS_CMD = 179,// 0xB3
        GETPOWER_CMD = 180,// 0xB4
        GETHRAVG_CMD = 181,// 0xB5
        GETHRMAX_CMD = 182,// 0xB6
        GETUSERDATA1_CMD = 190,// 0xBE
        GETUSERDATA2_CMD = 191,// 0xBF
        DATA_CMD_SHORT_MAX = 192
    }
    const enum SHORT_AUDIO_CMDS {
        GETAUDIOCHANNEL_CMD = 192,//AUDIO_CMD_SHORT_MIN
        GETAUDIOVOLUME_CMD = 193,// 0xC1
        GETAUDIOMUTE_CMD = 194,// 0xC2
        AUDIO_CMD_SHORT_MAX = 195
    }
    const enum SHORT_TEXTCFG_CMDS {
        ENDTEXT_CMD = 224,//TEXTCFG_CMD_SHORT_MIN
        DISPLAYPOPUP_CMD = 225,// 0xE1
        TEXTCFG_CMD_SHORT_MAX = 226
    }
    const enum SHORT_TEXTSTATUS_CMDS {
        GETPOPUPSTATUS_CMD = 229,// TEXTSTATUS_CMD_SHORT_MIN
        TEXTSTATUS_CMD_SHORT_MAX = 230
    }
    const enum LONG_CTRL_CMDS {
        AUTOUPLOAD_CMD = 1,// CTRL_CMD_LONG_MIN
        UPLIST_CMD = 2,// 0x02
        UPSTATUSSEC_CMD = 4,// 0x04
        UPLISTSEC_CMD = 5,// 0x05
        CTRL_CMD_LONG_MAX = 6
    }
    const enum LONG_CFG_CMDS {
        IDDIGITS_CMD = 16,//  CFG_CMD_LONG_MIN
        SETTIME_CMD = 17,// 0x11
        SETDATE_CMD = 18,// 0x12
        SETTIMEOUT_CMD = 19,// 0x13
        SETUSERCFG1_CMD = 26,// 0x1A
        SETUSERCFG2_CMD = 27,// 0x1B
        CFG_CMD_LONG_MAX = 28
    }
    const enum LONG_DATA_CMDS {
        SETTWORK_CMD = 32,//DATA_CMD_LONG_MIN
        SETHORIZONTAL_CMD = 33,// 0x21
        SETVERTICAL_CMD = 34,// 0x22
        SETCALORIES_CMD = 35,// 0x23
        SETPROGRAM_CMD = 36,// 0x24
        SETSPEED_CMD = 37,// 0x25
        SETGRADE_CMD = 40,// 0x28
        SETGEAR_CMD = 41,// 0x29
        SETUSERINFO_CMD = 43,// 0x2B
        SETTORQUE_CMD = 44,// 0x2C
        SETLEVEL_CMD = 45,// 0x2D
        SETTARGETHR_CMD = 48,// 0x30
        SETGOAL_CMD = 50,// 0x32
        SETMETS_CMD = 51,// 0x33
        SETPOWER_CMD = 52,// 0x34
        SETHRZONE_CMD = 53,// 0x35
        SETHRMAX_CMD = 54,// 0x36
        DATA_CMD_LONG_MAX = 55
    }
    const enum LONG_AUDIO_CMDS {
        SETCHANNELRANGE_CMD = 64,// AUDIO_CMD_LONG_MIN
        SETVOLUMERANGE_CMD = 65,// 0x41
        SETAUDIOMUTE_CMD = 66,// 0x42
        SETAUDIOCHANNEL_CMD = 67,// 0x43
        SETAUDIOVOLUME_CMD = 68,// 0x44
        AUDIO_CMD_LONG_MAX = 69
    }
    const enum LONG_TEXTCFG_CMDS {
        STARTTEXT_CMD = 96,// TEXTCFG_CMD_LONG_MIN
        APPENDTEXT_CMD = 97,// 0x61
        TEXTCFG_CMD_LONG_MAX = 98
    }
    const enum LONG_TEXTSTATUS_CMDS {
        GETTEXTSTATUS_CMD = 101,//  TEXTSTATUS_CMD_LONG_MIN,
        TEXTSTATUS_CMD_LONG_MAX = 102
    }
    const enum LONG_CAP_CMDS {
        GETCAPS_CMD = 112,//  CAP_CMD_LONG_MIN
        GETUSERCAPS1_CMD = 126,// 0x7E
        GETUSERCAPS2_CMD = 127,// 0x7F
        CAP_CMD_LONG_MAX = 128
    }
    const enum PROPRIETARY_GET_CMDS {
        GETPMCFG_CMD = 126,//GETUSERCAPS1_CMD
        GETPMDATA_CMD = 127
    }
    const enum LONG_PMPROPRIETARY_CMDS {
        SETPMCFG_CMD = 118,//   PMPROPRIETARY_CMD_LONG_MIN
        SETPMDATA_CMD = 119,// 0x77
        GETPMCFG_CMD = 126,// 0x7E
        GETPMDATA_CMD = 127,// 0x7F
        PMPROPRIETARY_CMD_LONG_MAX = 128
    }
    const GETPMCFG_CMD_SHORT_MIN = 128;
    const GETPMCFG_CMD_LONG_MIN = 80;
    const SETPMCFG_CMD_SHORT_MIN = 224;
    const SETPMCFG_CMD_LONG_MIN = 0;
    const GETPMDATA_CMD_SHORT_MIN = 160;
    const GETPMDATA_CMD_LONG_MIN = 104;
    const SETPMDATA_CMD_SHORT_MIN = 208;
    const SETPMDATA_CMD_LONG_MIN = 48;
    const enum PM_SHORT_PULL_CFG_CMDS {
        PM_GET_FW_VERSION = 128,// GETPMCFG_CMD_SHORT_MIN
        PM_GET_HW_VERSION = 129,// 0x81
        PM_GET_HW_ADDRESS = 130,// 0x82
        PM_GET_TICK_TIMEBASE = 131,// 0x83
        PM_GET_HRM = 132,// 0x84
        PM_GET_DATETIME = 133,// 0x85
        PM_GET_SCREENSTATESTATUS = 134,// 0x86
        PM_GET_RACE_LANE_REQUEST = 135,// 0x87
        PM_GET_ERG_LOGICALADDR_REQUEST = 136,// 0x88
        PM_GET_WORKOUTTYPE = 137,// 0x89
        PM_GET_DISPLAYTYPE = 138,// 0x8A
        PM_GET_DISPLAYUNITS = 139,// 0x8B
        PM_GET_LANGUAGETYPE = 140,// 0x8C
        PM_GET_WORKOUTSTATE = 141,// 0x8D
        PM_GET_INTERVALTYPE = 142,// 0x8E
        PM_GET_OPERATIONALSTATE = 143,// 0x8F
        PM_GET_LOGCARDSTATE = 144,// 0x90
        PM_GET_LOGCARDSTATUS = 145,// 0x91
        PM_GET_POWERUPSTATE = 146,// 0x92
        PM_GET_ROWINGSTATE = 147,// 0x93
        PM_GET_SCREENCONTENT_VERSION = 148,// 0x94
        PM_GET_COMMUNICATIONSTATE = 149,// 0x95
        PM_GET_RACEPARTICIPANTCOUNT = 150,// 0x96
        PM_GET_BATTERYLEVELPERCENT = 151,// 0x97
        PM_GET_RACEMODESTATUS = 152,// 0x98
        PM_GET_INTERNALLOGPARAMS = 153,// 0x99
        PM_GET_PRODUCTCONFIGURATION = 154,// 0x9A
        PM_GET_ERGSLAVEDISCOVERREQUESTSTATUS = 155,// 0x9B
        PM_GET_WIFICONFIG = 156,// 0x9C
        PM_GET_CPUTICKRATE = 157,// 0x9D
        PM_GET_LOGCARDCENSUS = 158,// 0x9E
        PM_GET_WORKOUTINTERVALCOUNT = 159,// 0x9F
        PM_GET_WORKOUTDURATION = 232,// 0xE8
        PM_GET_WORKOTHER = 233,// 0xE9
        PM_GET_EXTENDED_HRM = 234,// 0xEA
        PM_GET_DEFCALIBRATIONVERIFIED = 235,// 0xEB
        PM_GET_FLYWHEELSPEED = 236,// 0xEC
        PM_GET_ERGMACHINETYPE = 237,// 0xED
        GETPMCFG_CMD_SHORT_MAX = 238
    }
    const enum PM_SHORT_PULL_DATA_CMDS {
        PM_GET_WORKTIME = 160,// GETPMDATA_CMD_SHORT_MIN
        PM_GET_PROJECTED_WORKTIME = 161,// 0xA1
        PM_GET_TOTAL_RESTTIME = 162,// 0xA2
        PM_GET_WORKDISTANCE = 163,// 0xA3
        PM_GET_TOTAL_WORKDISTANCE = 164,// 0xA4
        PM_GET_PROJECTED_WORKDISTANCE = 165,// 0xA5
        PM_GET_RESTDISTANCE = 166,// 0xA6
        PM_GET_TOTAL_RESTDISTANCE = 167,// 0xA7
        PM_GET_STROKE_500MPACE = 168,// 0xA8
        PM_GET_STROKE_POWER = 169,// 0xA9
        PM_GET_STROKE_CALORICBURNRATE = 170,// 0xAA
        PM_GET_SPLIT_AVG_500MPACE = 171,// 0xAB
        PM_GET_SPLIT_AVG_POWER = 172,// 0xAC
        PM_GET_SPLIT_AVG_CALORICBURNRATE = 173,// 0xAD
        PM_GET_SPLIT_AVG_CALORIES = 174,// 0xAE
        PM_GET_TOTAL_AVG_500MPACE = 175,// 0xAF
        PM_GET_TOTAL_AVG_POWER = 176,// 0xB0
        PM_GET_TOTAL_AVG_CALORICBURNRATE = 177,// 0xB1
        PM_GET_TOTAL_AVG_CALORIES = 178,// 0xB2
        PM_GET_STROKERATE = 179,// 0xB3
        PM_GET_SPLIT_AVG_STROKERATE = 180,// 0xB4
        PM_GET_TOTAL_AVG_STROKERATE = 181,// 0xB5
        PM_GET_AVG_HEARTRATE = 182,// 0xB6
        PM_GET_ENDING_AVG_HEARTRATE = 183,// 0xB7
        PM_GET_REST_AVG_HEARTRATE = 184,// 0xB8
        PM_GET_SPLITTIME = 185,// 0xB9
        PM_GET_LASTSPLITTIME = 186,// 0xBA
        PM_GET_SPLITDISTANCE = 187,// 0xBB
        PM_GET_LASTSPLITDISTANCE = 188,// 0xBC
        PM_GET_LASTRESTDISTANCE = 189,// 0xBD
        PM_GET_TARGETPACETIME = 190,// 0xBE
        PM_GET_STROKESTATE = 191,// 0xBF
        PM_GET_STROKERATESTATE = 192,// 0xC0
        PM_GET_DRAGFACTOR = 193,// 0xC1
        PM_GET_ENCODERPERIOD = 194,// 0xC2
        PM_GET_HEARTRATESTATE = 195,// 0xC3
        PM_GET_SYNCDATA = 196,// 0xC4
        PM_GET_SYNCDATAALL = 197,// 0xC5
        PM_GET_RACEDATA = 198,// 0xC6
        PM_GET_TICKTIME = 199,// 0xC7
        PM_GET_ERRORTYPE = 200,// 0xC8
        PM_GET_ERRORVALUE = 201,// 0xC9
        PM_GET_STATUSTYPE = 202,// 0xCA
        PM_GET_STATUSVALUE = 203,// 0xCB
        PM_GET_EPMSTATUS = 204,// 0xCC
        PM_GET_DISPLAYUPDATETIME = 205,// 0xCD
        PM_GET_SYNCFRACTIONALTIME = 206,// 0xCE
        PM_GET_RESTTIME = 207,// 0xCF
        GETPMDATA_CMD_SHORT_MAX = 208
    }
    const enum PM_SHORT_PUSH_DATA_CMDS {
        PM_SET_SYNC_DISTANCE = 208,// SETPMDATA_CMD_SHORT_MIN
        PM_SET_SYNC_STROKEPACE = 209,// 0xD1
        PM_SET_SYNC_AVG_HEARTRATE = 210,// 0xD2
        PM_SET_SYNC_TIME = 211,// 0xD3
        PM_SET_SYNC_SPLIT_DATA = 212,// 0xD4
        PM_SET_SYNC_ENCODER_PERIOD = 213,// 0xD5
        PM_SET_SYNC_VERSION_INFO = 214,// 0xD6
        PM_SET_SYNC_RACETICKTIME = 215,// 0xD7
        PM_SET_SYNC_DATAALL = 216,// 0xD8
        SETPMDATA_CMD_SHORT_MAX = 217
    }
    const enum PM_SHORT_PUSH_CFG_CMDS {
        PM_SET_RESET_ALL = 224,// SETPMCFG_CMD_SHORT_MIN
        PM_SET_RESET_ERGNUMBER = 225,// 0xE1
        SETPMCFG_CMD_SHORT_MAX = 226
    }
    const enum PM_LONG_PUSH_CFG_CMDS {
        PM_SET_BAUDRATE = 0,// SETPMCFG_CMD_LONG_MIN
        PM_SET_WORKOUTTYPE = 1,// 0x01
        PM_SET_STARTTYPE = 2,// 0x02
        PM_SET_WORKOUTDURATION = 3,// 0x03
        PM_SET_RESTDURATION = 4,// 0x04
        PM_SET_SPLITDURATION = 5,// 0x05
        PM_SET_TARGETPACETIME = 6,// 0x06
        PM_SET_INTERVALIDENTIFIER = 7,// 0x07
        PM_SET_OPERATIONALSTATE = 8,// 0x08
        PM_SET_RACETYPE = 9,// 0x09
        PM_SET_WARMUPDURATION = 10,// 0x0A
        PM_SET_RACELANESETUP = 11,// 0x0B
        PM_SET_RACELANEVERIFY = 12,// 0x0C
        PM_SET_RACESTARTPARAMS = 13,// 0x0D
        PM_SET_ERGSLAVEDISCOVERYREQUEST = 14,// 0x0E
        PM_SET_BOATNUMBER = 15,// 0x0F
        PM_SET_ERGNUMBER = 16,// 0x10
        PM_SET_COMMUNICATIONSTATE = 17,// 0x11
        PM_SET_CMDUPLIST = 18,// 0x12
        PM_SET_SCREENSTATE = 19,// 0x13
        PM_CONFIGURE_WORKOUT = 20,// 0x14
        PM_SET_TARGETAVGWATTS = 21,// 0x15
        PM_SET_TARGETCALSPERHR = 22,// 0x16
        PM_SET_INTERVALTYPE = 23,// 0x17
        PM_SET_WORKOUTINTERVALCOUNT = 24,// 0x18
        PM_SET_DISPLAYUPDATERATE = 25,// 0x19
        PM_SET_AUTHENPASSWORD = 26,// 0x1A
        PM_SET_TICKTIME = 27,// 0x1B
        PM_SET_TICKTIMEOFFSET = 28,// 0x1C
        PM_SET_RACEDATASAMPLETICKS = 29,// 0x1D
        PM_SET_RACEOPERATIONTYPE = 30,// 0x1E
        PM_SET_RACESTATUSDISPLAYTICKS = 31,// 0x1F
        PM_SET_RACESTATUSWARNINGTICKS = 32,// 0x20
        PM_SET_RACEIDLEMODEPARAMS = 33,// 0x21
        PM_SET_DATETIME = 34,// 0x22
        PM_SET_LANGUAGETYPE = 35,// 0x23
        PM_SET_WIFICONFIG = 36,// 0x24
        PM_SET_CPUTICKRATE = 37,// 0x25
        PM_SET_LOGCARDUSER = 38,// 0x26
        PM_SET_SCREENERRORMODE = 39,// 0x27
        PM_SET_CABLETEST = 40,// 0x28
        PM_SET_USER_ID = 41,// 0x29
        PM_SET_USER_PROFILE = 42,// 0x2A
        PM_SET_HRM = 43,// 0x2B
        PM_SET_SENSOR_CHANNEL = 47,// 0x2F sensor channel
        SETPMCFG_CMD_LONG_MAX = 48
    }
    const enum PM_LONG_PUSH_DATA_CMDS {
        PM_SET_TEAM_DISTANCE = 48,// SETPMDATA_CMD_LONG_MIN
        PM_SET_TEAM_FINISH_TIME = 49,// 0x31
        PM_SET_RACEPARTICIPANT = 50,// 0x32
        PM_SET_RACESTATUS = 51,// 0x33
        PM_SET_LOGCARDMEMORY = 52,// 0x34
        PM_SET_DISPLAYSTRING = 53,// 0x35
        PM_SET_DISPLAYBITMAP = 54,// 0x36
        PM_SET_LOCALRACEPARTICIPANT = 55,// 0x37
        PM_SET_GAMEPARAMS = 56,// 0x38
        PM_SET_EXTENDED_HRBELT_INFO = 57,// 0x39
        PM_SET_EXTENDED_HRM = 58,// 0x3A
        PM_SET_LEDBACKLIGHT = 59,// 0x3B
        PM_SET_ANTRFMODE = 78,// 0x4E mfg support only
        PM_SET_MEMORY = 79,// 0x4F debug only
        SETPMDATA_CMD_LONG_MAX = 80
    }
    const enum PM_LONG_PULL_CFG_CMDS {
        PM_GET_ERGNUMBER = 80,// GETPMCFG_CMD_LONG_MIN
        PM_GET_ERGNUMBERREQUEST = 81,// 0x51
        PM_GET_USERIDSTRING = 82,// 0x52
        PM_GET_LOCALRACEPARTICIPANT = 83,// 0x53
        PM_GET_USER_ID = 84,// 0x54
        PM_GET_USER_PROFILE = 85,// 0x55
        PM_GET_HRBELT_INFO = 86,// 0x56
        PM_GET_EXTENDED_HRBELT_INFO = 87,// 0x57
        GETPMCFG_CMD_LONG_MAX = 88
    }
    const enum PM_LONG_PULL_DATA_CMDS {
        PM_GET_MEMORY = 104,// GETPMDATA_CMD_LONG_MIN
        PM_GET_LOGCARDMEMORY = 105,// 0x69
        PM_GET_INTERNALLOGMEMORY = 106,// 0x6A
        PM_GET_FORCEPLOTDATA = 107,// 0x6B
        PM_GET_HEARTBEATDATA = 108,// 0x6C
        PM_GET_UI_EVENTS = 109,// 0x6D
        CSAFE_PM_GET_STROKESTATS = 110,// 0x6E
        CSAFE_PM_GET_DIAGLOG_RECORD_NUM = 112,// 0x70
        CSAFE_PM_GET_DIAGLOG_RECORD = 113,// 0x71
        PM_GET_CURRENT_WORKOUT_HASH = 114,// 0x72
        PM_GET_GAME_SCORE = 120,// 0x78
        GETPMDATA_CMD_LONG_MAX = 121
    }
    const PREVOK_FLG = 0;
    const PREVREJECT_FLG = 16;
    const PREVBAD_FLG = 32;
    const PREVNOTRDY_FLG = 48;
    const PREVFRAMESTATUS_MSK = 48;
    const SLAVESTATE_ERR_FLG = 0;
    const SLAVESTATE_RDY_FLG = 1;
    const SLAVESTATE_IDLE_FLG = 2;
    const SLAVESTATE_HAVEID_FLG = 3;
    const SLAVESTATE_INUSE_FLG = 5;
    const SLAVESTATE_PAUSE_FLG = 6;
    const SLAVESTATE_FINISH_FLG = 7;
    const SLAVESTATE_MANUAL_FLG = 8;
    const SLAVESTATE_OFFLINE_FLG = 9;
    const FRAMECNT_FLG = 128;
    const SLAVESTATE_MSK = 15;
    const AUTOSTATUS_FLG = 1;
    const UPSTATUS_FLG = 2;
    const UPLIST_FLG = 4;
    const ACK_FLG = 16;
    const EXTERNCONTROL_FLG = 64;
    const CAPCODE_PROTOCOL = 0;
    const CAPCODE_POWER = 1;
    const CAPCODE_TEXT = 2;
    const DISTANCE_MILE_0_0 = 1;
    const DISTANCE_MILE_0_1 = 2;
    const DISTANCE_MILE_0_2 = 3;
    const DISTANCE_MILE_0_3 = 4;
    const DISTANCE_FEET_0_0 = 5;
    const DISTANCE_INCH_0_0 = 6;
    const WEIGHT_LBS_0_0 = 7;
    const WEIGHT_LBS_0_1 = 8;
    const DISTANCE_FEET_1_0 = 10;
    const SPEED_MILEPERHOUR_0_0 = 16;
    const SPEED_MILEPERHOUR_0_1 = 17;
    const SPEED_MILEPERHOUR_0_2 = 18;
    const SPEED_FEETPERMINUTE_0_0 = 19;
    const DISTANCE_KM_0_0 = 33;
    const DISTANCE_KM_0_1 = 34;
    const DISTANCE_KM_0_2 = 35;
    const DISTANCE_METER_0_0 = 36;
    const DISTANCE_METER_0_1 = 37;
    const DISTANCE_CM_0_0 = 38;
    const WEIGHT_KG_0_0 = 39;
    const WEIGHT_KG_0_1 = 40;
    const SPEED_KMPERHOUR_0_0 = 48;
    const SPEED_KMPERHOUR_0_1 = 49;
    const SPEED_KMPERHOUR_0_2 = 50;
    const SPEED_METERPERMINUTE_0_0 = 51;
    const PACE_MINUTEPERMILE_0_0 = 55;
    const PACE_MINUTEPERKM_0_0 = 56;
    const PACE_SECONDSPERKM_0_0 = 57;
    const PACE_SECONDSPERMILE_0_0 = 58;
    const DISTANCE_FLOORS_0_0 = 65;
    const DISTANCE_FLOORS_0_1 = 66;
    const DISTANCE_STEPS_0_0 = 67;
    const DISTANCE_REVS_0_0 = 68;
    const DISTANCE_STRIDES_0_0 = 69;
    const DISTANCE_STROKES_0_0 = 70;
    const MISC_BEATS_0_0 = 71;
    const ENERGY_CALORIES_0_0 = 72;
    const GRADE_PERCENT_0_0 = 74;
    const GRADE_PERCENT_0_2 = 75;
    const GRADE_PERCENT_0_1 = 76;
    const CADENCE_FLOORSPERMINUTE_0_1 = 79;
    const CADENCE_FLOORSPERMINUTE_0_0 = 80;
    const CADENCE_STEPSPERMINUTE_0_0 = 81;
    const CADENCE_REVSPERMINUTE_0_0 = 82;
    const CADENCE_STRIDESPERMINUTE_0_0 = 83;
    const CADENCE_STROKESPERMINUTE_0_0 = 84;
    const MISC_BEATSPERMINUTE_0_0 = 85;
    const BURN_CALORIESPERMINUTE_0_0 = 86;
    const BURN_CALORIESPERHOUR_0_0 = 87;
    const POWER_WATTS_0_0 = 88;
    const ENERGY_INCHLB_0_0 = 90;
    const ENERGY_FOOTLB_0_0 = 91;
    const ENERGY_NM_0_0 = 92;
    const KG_TO_LBS = 2.2046;
    const LBS_TO_KG: number;
    const IDDIGITS_MIN = 2;
    const IDDIGITS_MAX = 5;
    const DEFAULT_IDDIGITS = 5;
    const DEFAULT_ID = 0;
    const MANUAL_ID = 999999999;
    const DEFAULT_SLAVESTATE_TIMEOUT = 20;
    const PAUSED_SLAVESTATE_TIMEOUT = 220;
    const INUSE_SLAVESTATE_TIMEOUT = 6;
    const IDLE_SLAVESTATE_TIMEOUT = 30;
    const BASE_YEAR = 1900;
    const DEFAULT_STATUSUPDATE_INTERVAL = 256;
    const DEFAULT_CMDUPLIST_INTERVAL = 256;
}
declare namespace ergometer.utils {
    /**
     * Created by tijmen on 04/07/2017.
     *
     * queue function calls which returns a promise, converted to typescript
     * needed as work around for web blue tooth, this ensures that only one call is processed at at time
     *
     *
     */
    /**
     * @return {Object}
     */
    /**
     * It limits concurrently executed promises
     *
     * @param {Number} [maxPendingPromises=Infinity] max number of concurrently executed promises
     * @param {Number} [maxQueuedPromises=Infinity]  max number of queued promises
     * @constructor
     *
     * @example
     *
     * var queue = new Queue(1);
     *
     * queue.add(function () {
       *     // resolve of this promise will resume next request
       *     return downloadTarballFromGithub(url, file);
       * })
     * .then(function (file) {
       *     doStuffWith(file);
       * });
     *
     * queue.add(function () {
       *     return downloadTarballFromGithub(url, file);
       * })
     * // This request will be paused
     * .then(function (file) {
       *     doStuffWith(file);
       * });
     */
    interface IPromiseFunction {
        (...args: any[]): Promise<any | void>;
    }
    class FunctionQueue {
        /**
         * @param {*} value
         * @returns {LocalPromise}
         */
        private resolveWith;
        private maxPendingPromises;
        private maxQueuedPromises;
        private pendingPromises;
        private queue;
        constructor(maxPendingPromises?: number, maxQueuedPromises?: number);
        /**
         * @param {promiseGenerator}  a function which returns a promise
         * @param {context} the object which is the context where the function is called in
         * @param  {params} array of parameters for the function
         * @return {Promise} promise which is resolved when the function is acually called
         */
        add(promiseGenerator: IPromiseFunction, context: any, ...params: any[]): Promise<any | void>;
        /**
         * Number of simultaneously running promises (which are resolving)
         *
         * @return {number}
         */
        getPendingLength(): number;
        /**
         * Number of queued promises (which are waiting)
         *
         * @return {number}
         */
        getQueueLength(): number;
        /**
         * @returns {boolean} true if first item removed from queue
         * @private
         */
        private _dequeue;
    }
}
declare namespace ergometer.csafe {
    const enum SlaveState {
        ERROR = 0,
        READY = 1,
        IDLE = 2,
        HAVEID = 3,
        INUSE = 5,
        PAUZED = 6,
        FINISHED = 7,
        MANUAL = 8,
        OFFLINE = 9
    }
    const enum PrevFrameState {
        OK = 0,
        REJECT = 1,
        BAD = 2,
        NOT_READY = 3
    }
    interface ICommandParamsBase {
        onError?: ErrorHandler;
        onDataReceived?: (data: any) => void;
    }
    interface IRawCommand {
        waitForResponse: boolean;
        command: number;
        detailCommand?: number;
        data?: number[];
        onDataReceived?: (data: DataView) => void;
        onError?: ErrorHandler;
        /** called with the status byte of the response frame when the frame ended without a reply for this command.
         * The PM answers some commands (like get status) with only the status byte of the frame. */
        onFrameStatus?: (statusByte: number) => void;
        responseBuffer?: IResponseBuffer;
    }
    interface IBuffer {
        rawCommands: IRawCommand[];
        addRawCommand(info: IRawCommand): any;
        send(success?: () => void, error?: ErrorHandler): Promise<void>;
    }
    interface IResponseBuffer {
        monitorStatus: SlaveState;
        prevFrameState: PrevFrameState;
        commands: IRawCommand[];
    }
    interface ICommand {
        (buffer: IBuffer, monitor: PerformanceMonitorBase): void;
    }
    class CommandManagager {
        private _commands;
        register(createCommand: ICommand): void;
        apply(buffer: IBuffer, monitor: PerformanceMonitorBase): void;
    }
    var commandManager: CommandManagager;
    interface ICommandSetStandardValue extends ICommandParamsBase {
        value: number;
    }
    function registerStandardSet<T extends ICommandParamsBase>(functionName: string, command: number, setParams: (params: T) => number[]): void;
    function registerStandardSetConfig<T extends ICommandParamsBase>(functionName: string, command: number, setParams: (params: T) => number[]): void;
    function registerStandardGetConfig<T extends ICommandParamsBase, U>(functionName: string, detailCommand: number, converter: (data: DataView) => U): void;
    function registerStandardShortGet<T extends ICommandParamsBase, U>(functionName: string, command: number, converter: (data: DataView) => U): void;
    function registerStandardProprietarySetConfig<T extends ICommandParamsBase>(functionName: string, command: number, setParams: (params: T) => number[]): void;
    function registerStandardProprietarySetData<T extends ICommandParamsBase>(functionName: string, command: number, setParams: (params: T) => number[]): void;
    function registerStandardProprietarySetConfigResponse<T extends ICommandParamsBase, U>(functionName: string, command: number, setParams: (params: T) => number[], converter: (data: DataView) => U): void;
    function registerStandardProprietaryGetConfig<T extends ICommandParamsBase, U>(functionName: string, detailCommand: number, converter: (data: DataView) => U, getParams?: (params: T) => number[]): void;
    function registerStandardProprietaryGetData<T extends ICommandParamsBase, U>(functionName: string, detailCommand: number, converter: (data: DataView) => U, getParams?: (params: T) => number[]): void;
    function registerStandardShortCommand<T extends ICommandParamsBase>(functionName: string, command: number): void;
    /** read a fixed length ascii string, trailing zero bytes and spaces are removed */
    function readAscii(data: DataView, offset: number, length: number): string;
    /** convert a string to a fixed length ascii byte array, padded with zeros */
    function asciiToBytes(value: string, length: number): number[];
    /** a 4 byte value as an array of bytes, most significant byte first */
    function uint32ToBytesMSB(value: number): number[];
    /** a 2 byte value as an array of bytes, most significant byte first */
    function uint16ToBytesMSB(value: number): number[];
    interface ICommandGetAvgHeartRate extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Average heart rate of the workout, in beats per minute.
         *
         * Command: CSAFE_PM_GET_AVG_HEART_RATE (0xB6), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0, average beats/min.
         */
        getAvgHeartRate(params: ICommandGetAvgHeartRate): IBuffer;
    }
    interface ICommandGetEndingAvgHeartRate extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Average heart rate of the current split or interval, in beats per minute.
         *
         * Command: CSAFE_PM_GET_ENDING_AVG_HEARTRATE (0xB7), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0, split/interval average beats/min.
         */
        getEndingAvgHeartRate(params: ICommandGetEndingAvgHeartRate): IBuffer;
    }
    interface IHeartRateMonitorInfo {
        status: number;
        manufacturerId: number;
        deviceType: number;
        deviceNumber: number;
    }
    interface ICommandGetHeartRateMonitor extends ICommandParamsBase {
        onDataReceived: (value: IHeartRateMonitorInfo) => void;
    }
    interface IBuffer {
        /**
         * The ant heart rate monitor (belt) paired with the PM, with a 2 byte device number.
         * See getExtendedHeartRateMonitor for the 4 byte version.
         *
         * Command: CSAFE_PM_GET_HRM (0x84), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0 channel status (0 inactive, 1 discovery, 2 paired). When paired:
         * byte 1 manufacturer id, byte 2 device type, bytes 3-4 device number (most significant byte first);
         * otherwise bytes 1-4 are 0.
         */
        getHeartRateMonitor(params: ICommandGetHeartRateMonitor): IBuffer;
    }
    interface ICommandGetExtendedHeartRateMonitor extends ICommandParamsBase {
        onDataReceived: (value: IHeartRateMonitorInfo) => void;
    }
    interface IBuffer {
        /**
         * The heart rate monitor (belt) paired with the PM, with a 4 byte device number (ant and bluetooth).
         * The counterpart of setExtendedHeartRateMonitor; getHeartRateMonitor is the 2 byte version.
         *
         * Command: CSAFE_PM_GET_EXTENDED_HRM (0xEA), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0 channel status, byte 1 manufacturer id, byte 2 device type,
         * bytes 3-6 device number (most significant byte first).
         */
        getExtendedHeartRateMonitor(params: ICommandGetExtendedHeartRateMonitor): IBuffer;
    }
    interface ICommandHeartRate extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Current heart rate, in beats per minute.
         *
         * Command: CSAFE_GETHRCUR_CMD (0xB0), public CSAFE short command.
         * Response: byte 0, beats/min.
         */
        getHeartRate(params: ICommandHeartRate): IBuffer;
    }
    interface ICommandGetHeartRateState extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The heart rate state.
         *
         * Command: CSAFE_PM_GET_HEARTRATESTATE (0xC3), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0, heart rate state. The spec does not list the values.
         */
        getHeartRateState(params: ICommandGetHeartRateState): IBuffer;
    }
    interface ICommandGetHeartbeatData extends ICommandParamsBase {
        blockLength?: number;
        onDataReceived: (value: number[]) => void;
    }
    interface IBuffer {
        /**
         * The heart beat samples recorded since the last read, as 16 bit values.
         *
         * Command: CSAFE_PM_GET_HEARTBEATDATA (0x6C), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Sends: byte 0, block length in bytes (max 32, so 16 samples; default 32).
         * Response: always 33 bytes. Byte 0 is the number of valid data bytes, followed by
         * the samples, least significant byte first. The spec gives no unit for the samples.
         */
        getHeartbeatData(params: ICommandGetHeartbeatData): IBuffer;
    }
    interface ICommandGetRestAvgHeartRate extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Average heart rate of the rest interval, in beats per minute.
         *
         * Command: CSAFE_PM_GET_REST_AVG_HEARTRATE (0xB8), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0, rest interval average beats/min.
         */
        getRestAvgHeartRate(params: ICommandGetRestAvgHeartRate): IBuffer;
    }
    interface ICommandSetExtendedHeartRateMonitorParams extends ICommandParamsBase {
        manufacturerId: number;
        deviceType: number;
        deviceNumber: number;
    }
    interface IBuffer {
        /**
         * Pair a known heart rate belt with the PM, so the user does not have to pair it in the menus.
         * Use the values of getExtendedHeartRateMonitor that the app saved earlier.
         *
         * Command: CSAFE_PM_SET_EXTENDED_HRM (0x3A), C2 proprietary, sent in the CSAFE_SETPMDATA_CMD (0x77) wrapper.
         * Sends: byte 0 manufacturer id, byte 1 device type, bytes 2-5 belt id (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setExtendedHeartRateMonitor(params: ICommandSetExtendedHeartRateMonitorParams): IBuffer;
    }
    interface ICommandGetBatteryLevelPercent extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The battery level, in percent.
         *
         * Command: CSAFE_PM_GET_BATTERYLEVELPERCENT (0x97), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0, battery level percent.
         */
        getBatteryLevelPercent(params: ICommandGetBatteryLevelPercent): IBuffer;
    }
    interface ICommandGetCurrentWorkoutHash extends ICommandParamsBase {
        onDataReceived: (value: string) => void;
    }
    interface IBuffer {
        /**
         * The hash of the current (last logged) workout, as 16 uppercase hex characters, most significant byte first.
         * The Bluetooth logged workout characteristic (0x003F) sends the same hash.
         *
         * Command: CSAFE_PM_GET_CURRENT_WORKOUT_HASH (0x72), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Sends: byte 0, 0 (unused).
         * Response: bytes 0-7 hash (most significant byte first), bytes 8-15 0 (unused).
         */
        getCurrentWorkoutHash(params: ICommandGetCurrentWorkoutHash): IBuffer;
    }
    interface ICommandGetDateTime extends ICommandParamsBase {
        onDataReceived: (value: Date) => void;
    }
    interface IBuffer {
        /**
         * The date and time of the clock of the PM, returned as a local time Date.
         *
         * Command: CSAFE_PM_GET_DATETIME (0x85), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0 hours (1-12), byte 1 minutes (0-59), byte 2 meridiem (0 AM, 1 PM),
         * byte 3 month (1-12), byte 4 day (1-31), bytes 5-6 year (most significant byte first).
         */
        getDateTime(params: ICommandGetDateTime): IBuffer;
    }
    interface ICommandGetDisplayType extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The display type of the workout screen.
         *
         * Command: CSAFE_PM_GET_DISPLAYTYPE (0x8A), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0: 0 standard, 1 force/velocity curve, 2 pace boat, 3 per stroke,
         * 4 simple (large format), 5 target.
         */
        getDisplayType(params: ICommandGetDisplayType): IBuffer;
    }
    interface ICommandGetDisplayUnits extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The display units of the PM.
         *
         * Command: CSAFE_PM_GET_DISPLAYUNITS (0x8B), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0: 0 time/meters, 1 pace, 2 watts, 3 caloric burn rate, 4 calories.
         */
        getDisplayUnits(params: ICommandGetDisplayUnits): IBuffer;
    }
    interface ICommandGetErgMachineType extends ICommandParamsBase {
        onDataReceived: (value: ErgmachineType) => void;
    }
    interface IBuffer {
        /**
         * The type of the machine (rower model, slides, dynamic, ski erg, bike erg ...).
         *
         * Command: CSAFE_PM_GET_ERGMACHINETYPE (0xED), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0, erg machine type (see ErgmachineType).
         */
        getErgMachineType(params: ICommandGetErgMachineType): IBuffer;
    }
    interface ICommandGetFirmwareVersion extends ICommandParamsBase {
        onDataReceived: (value: string) => void;
    }
    interface IBuffer {
        /**
         * The firmware version of the PM, as text.
         *
         * Command: CSAFE_PM_GET_FW_VERSION (0x80), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: 16 bytes firmware exe version, most significant byte first.
         */
        getFirmwareVersion(params: ICommandGetFirmwareVersion): IBuffer;
    }
    interface IGameScore {
        gameId: number;
        score: number;
    }
    interface ICommandGetGameScore extends ICommandParamsBase {
        onDataReceived: (value: IGameScore) => void;
    }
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
    interface ICommandGetHardwareAddressParams extends ICommandParamsBase {
        onDataReceived: (hwAddress: number[]) => void;
    }
    interface IBuffer {
        /**
         * The 4 byte hardware address of the PM, most significant byte first.
         * It is the unit serial number as stored in the manufacturing EEPROM.
         * It is needed as input for the usb authentication (setAuthenticationPassword).
         *
         * Command: CSAFE_PM_GET_HW_ADDRESS (0x82), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: bytes 0-3, hardware address (most significant byte first).
         */
        getHardwareAddress(params: ICommandGetHardwareAddressParams): IBuffer;
    }
    interface ICommandGetHardwareVersion extends ICommandParamsBase {
        onDataReceived: (value: string) => void;
    }
    interface IBuffer {
        /**
         * The hardware version of the PM, as text.
         *
         * Command: CSAFE_PM_GET_HW_VERSION (0x81), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: 16 bytes hardware version, most significant byte first.
         */
        getHardwareVersion(params: ICommandGetHardwareVersion): IBuffer;
    }
    interface ICommandGetLanguageType extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The language of the PM, the counterpart of setLanguageType.
         *
         * Command: CSAFE_PM_GET_LANGUAGETYPE (0x8C), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0, language type. The spec does not list the values.
         */
        getLanguageType(params: ICommandGetLanguageType): IBuffer;
    }
    interface IDistance {
        value: number;
        unit: Unit;
    }
    interface ICommandGetDistance extends ICommandParamsBase {
        onDataReceived: (version: IDistance) => void;
    }
    interface IBuffer {
        /**
         * The horizontal distance of the workout, with its unit.
         *
         * Command: CSAFE_GETHORIZONTAL_CMD (0xA1), public CSAFE short command.
         * Response: bytes 0-1 horizontal distance (least significant byte first), byte 2 units specifier.
         */
        getDistance(params: ICommandGetDistance): IBuffer;
    }
    interface ICommandGetOdometer extends ICommandParamsBase {
        onDataReceived: (value: IDistance) => void;
    }
    interface IBuffer {
        /**
         * The total distance the machine has done during its life time.
         *
         * Command: CSAFE_GETODOMETER_CMD (0x9B), public CSAFE short command.
         * Response: bytes 0-3 distance (least significant byte first), byte 4 units specifier.
         */
        getOdometer(params: ICommandGetOdometer): IBuffer;
    }
    interface ICommandGetSerialNumber extends ICommandParamsBase {
        onDataReceived: (value: string) => void;
    }
    interface IBuffer {
        /**
         * The 9 digit serial number of the PM.
         *
         * Command: CSAFE_GETSERIAL_CMD (0x94), public CSAFE short command.
         * Response: 9 ascii digits, most significant digit first.
         */
        getSerialNumber(params: ICommandGetSerialNumber): IBuffer;
    }
    interface ICommandGetUIEvents extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The user interface events (button presses) of the PM, as a 16 bit value.
         *
         * Command: CSAFE_PM_GET_UI_EVENTS (0x6D), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Sends: byte 0, 0 (unused).
         * Response: bytes 0-1 user interface events (most significant byte first).
         * The spec does not define the bits.
         */
        getUIEvents(params: ICommandGetUIEvents): IBuffer;
    }
    interface ICommandGetUnits extends ICommandParamsBase {
        onDataReceived: (value: Unit) => void;
    }
    interface IBuffer {
        /**
         * The units type of the PM. The PM only supports metric units.
         *
         * Command: CSAFE_GETUNITS_CMD (0x93), public CSAFE short command.
         * Response: byte 0, units type.
         */
        getUnits(params: ICommandGetUnits): IBuffer;
    }
    interface IVersion {
        ManufacturerId: number;
        CID: number;
        Model: number;
        HardwareVersion: number;
        FirmwareVersion: number;
    }
    interface ICommandGetVersion extends ICommandParamsBase {
        onDataReceived: (version: IVersion) => void;
    }
    interface IBuffer {
        /**
         * The CSAFE version information of the PM.
         *
         * Command: CSAFE_GETVERSION_CMD (0x91), public CSAFE short command.
         * Response: byte 0 manufacturer id (22 for Concept2), byte 1 class id (2), byte 2 model
         * (3 PM3, 4 PM4, 5 PM5), bytes 3-4 hardware version, bytes 5-6 software (firmware) version,
         * both least significant byte first.
         */
        getVersion(params: ICommandGetVersion): IBuffer;
    }
    interface ICommandSetAuthenticationPasswordParams extends ICommandParamsBase {
        hwAddress: number[];
        password: number[];
        onDataReceived?: (result: number) => void;
    }
    interface IBuffer {
        /**
         * Authenticate the host to the PM, so the full proprietary CSAFE command set becomes
         * available over usb (and rs485). Bluetooth does not require this.
         * The 8 byte password is the authenticating information that must be obtained from Concept2.
         *
         * Command: CSAFE_PM_SET_AUTHENPASSWORD (0x1A), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: bytes 0-3 hardware address (see getHardwareAddress), bytes 4-11 password,
         * both most significant byte first.
         * Response: byte 0, result. The spec does not list the result values.
         */
        setAuthenticationPassword(params: ICommandSetAuthenticationPasswordParams): IBuffer;
    }
    interface ICommandDateParams extends ICommandParamsBase {
        year: number;
        month: number;
        day: number;
    }
    interface IBuffer {
        /**
         * Set the date of the PM.
         *
         * Command: CSAFE_SETDATE_CMD (0x12), public CSAFE long command.
         * Sends: byte 0 year, byte 1 month, byte 2 day. The spec does not say how the year is coded
         * in one byte; this command sends the lowest byte of year.
         * Response: none, only the status byte of the frame.
         */
        setDate(params: ICommandDateParams): IBuffer;
    }
    interface ICommandSetDateTimeParams extends ICommandParamsBase {
        value: Date;
    }
    interface IBuffer {
        /**
         * Set the clock of the PM to a local time Date.
         *
         * Command: CSAFE_PM_SET_DATETIME (0x22), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 hours (1-12), byte 1 minutes (0-59), byte 2 meridiem (0 AM, 1 PM),
         * byte 3 month (1-12), byte 4 day (1-31), bytes 5-6 year (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setDateTime(params: ICommandSetDateTimeParams): IBuffer;
    }
    interface ICommandSetDisplayStringParams extends ICommandParamsBase {
        value: string;
    }
    interface IBuffer {
        /**
         * Show a text on the display of the PM (max 32 characters, bluetooth max 13).
         * Experimental: the PM5 accepts the command but does not show the text yet, also not after
         * setScreenState({screenType:ScreenType.Csave, value:ScreenValueCsafe.Custom}).
         *
         * Command: CSAFE_PM_SET_DISPLAYSTRING (0x35), C2 proprietary, sent in the CSAFE_SETPMDATA_CMD (0x77) wrapper.
         * Sends: one byte per character, up to 32 characters.
         * Response: none, only the status byte of the frame.
         */
        setDisplayString(params: ICommandSetDisplayStringParams): IBuffer;
    }
    interface ICommandSetGameParams extends ICommandParamsBase {
        gameType: number;
        workoutDuration: number;
        splitDuration: number;
        targetPaceTime: number;
        targetAvgWatts: number;
        targetCaloriesPerHour: number;
        targetStrokeRate: number;
    }
    interface IBuffer {
        /**
         * Set the parameters of a game.
         * Usb only: the request is 29 bytes, too big for one 20 byte bluetooth packet.
         *
         * Command: CSAFE_PM_SET_GAMEPARAMS (0x38), C2 proprietary, sent in the CSAFE_SETPMDATA_CMD (0x77) wrapper.
         * Sends: byte 0 game type id, then 4 bytes each, most significant byte first: workout duration
         * time, split duration time, target pace time, target average watts, target calories per hour;
         * byte 21 target stroke rate. The spec gives no units.
         * Response: none, only the status byte of the frame.
         */
        setGameParams(params: ICommandSetGameParams): IBuffer;
    }
    interface IBuffer {
        /**
         * Set the language of the PM.
         *
         * Command: CSAFE_PM_SET_LANGUAGETYPE (0x23), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0, language type. The spec does not list the values.
         * Response: none, only the status byte of the frame.
         */
        setLanguageType(params: ICommandSetStandardValue): IBuffer;
    }
    interface ICommandSetLedBacklightParams extends ICommandParamsBase {
        enabled: boolean;
        intensity?: number;
    }
    interface IBuffer {
        /**
         * Switch the led backlight of the PM on or off and set its intensity.
         *
         * Command: CSAFE_PM_SET_LEDBACKLIGHT (0x3B), C2 proprietary, sent in the CSAFE_SETPMDATA_CMD (0x77) wrapper.
         * Sends: byte 0 state (1 enabled, 0 disabled), byte 1 intensity (0 - 100%).
         * Response: none, only the status byte of the frame.
         */
        setLedBacklight(params: ICommandSetLedBacklightParams): IBuffer;
    }
    interface ICommandSetScreenErrorModeParams extends ICommandParamsBase {
        enabled: boolean;
    }
    interface IBuffer {
        /**
         * Enable or disable the display of error screens on the PM.
         *
         * Command: CSAFE_PM_SET_SCREENERRORMODE (0x27), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 mode (0 disable, 1 enable).
         * Response: none, only the status byte of the frame.
         */
        setScreenErrorMode(params: ICommandSetScreenErrorModeParams): IBuffer;
    }
    interface ICommandTimeParams extends ICommandParamsBase {
        hour: number;
        minute: number;
        second: number;
    }
    interface IBuffer {
        /**
         * Set the time of the PM.
         *
         * Command: CSAFE_SETTIME_CMD (0x11), public CSAFE long command.
         * Sends: byte 0 hour, byte 1 minute, byte 2 second.
         * Response: none, only the status byte of the frame.
         */
        setTime(params: ICommandTimeParams): IBuffer;
    }
    interface ICommandGetLastSplitDistance extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Work distance of the last (finished) split.
         *
         * Command: CSAFE_PM_GET_LAST_SPLITDISTANCE (0xBC), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, last work distance per split (most significant byte first).
         * The spec gives no unit; on a PM5 it is meters.
         */
        getLastSplitDistance(params: ICommandGetLastSplitDistance): IBuffer;
    }
    interface ICommandGetLastSplitTime extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Elapsed time of the last (finished) split.
         *
         * Command: CSAFE_PM_GET_LAST_SPLITTIME (0xBA), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, last elapsed time per split (most significant byte first).
         * The spec gives no unit; on a PM5 it is 0.01 seconds.
         */
        getLastSplitTime(params: ICommandGetLastSplitTime): IBuffer;
    }
    interface ICommandGetSplitAvg500mPace extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Average pace per 500m of the current split.
         *
         * Command: CSAFE_PM_GET_SPLIT_AVG_500M_PACE (0xAB), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, split average pace per 500m (most significant byte first).
         * The spec gives no unit; on a PM5 it is 0.01 seconds.
         */
        getSplitAvg500mPace(params: ICommandGetSplitAvg500mPace): IBuffer;
    }
    interface ICommandGetSplitAvgCaloricBurnRate extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Average caloric burn rate of the current split, in calories per hour.
         *
         * Command: CSAFE_PM_GET_SPLIT_AVG_CALORICBURNRATE (0xAD), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, split average cals/hr (most significant byte first).
         */
        getSplitAvgCaloricBurnRate(params: ICommandGetSplitAvgCaloricBurnRate): IBuffer;
    }
    interface ICommandGetSplitAvgCalories extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Average calories of the current split.
         *
         * Command: CSAFE_PM_GET_SPLIT_AVG_CALORIES (0xAE), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, split average calories (most significant byte first).
         */
        getSplitAvgCalories(params: ICommandGetSplitAvgCalories): IBuffer;
    }
    interface ICommandGetSplitAvgPower extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Average power of the current split, in watts.
         *
         * Command: CSAFE_PM_GET_SPLIT_AVG_POWER (0xAC), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, split average watts (most significant byte first).
         */
        getSplitAvgPower(params: ICommandGetSplitAvgPower): IBuffer;
    }
    interface ICommandGetSplitAvgStrokeRate extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Average stroke rate of the current split or interval, in strokes per minute.
         *
         * Command: CSAFE_PM_GET_SPLIT_AVG_STROKERATE (0xB4), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0, split/interval average strokes/min.
         */
        getSplitAvgStrokeRate(params: ICommandGetSplitAvgStrokeRate): IBuffer;
    }
    interface ICommandGetSplitDistance extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Work distance of the current split.
         *
         * Command: CSAFE_PM_GET_SPLITDISTANCE (0xBB), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, work distance per split (most significant byte first).
         * The spec gives no unit; on a PM5 it is meters.
         */
        getSplitDistance(params: ICommandGetSplitDistance): IBuffer;
    }
    interface ICommandGetSplitTime extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Elapsed time of the current split.
         *
         * Command: CSAFE_PM_GET_SPLITTIME (0xB9), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, elapsed time per split (most significant byte first).
         * The spec gives no unit; on a PM5 it is 0.01 seconds.
         */
        getSplitTime(params: ICommandGetSplitTime): IBuffer;
    }
    interface IBuffer {
        /**
         * Public CSAFE state machine command BADID.
         *
         * Command: CSAFE_BADID_CMD (0x88), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        badId(params?: ICommandParamsBase): IBuffer;
    }
    interface ICommandGetErrorCode extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The error code of the PM (the error codes are listed in appendix D of the spec).
         *
         * Command: CSAFE_GETERRORCODE_CMD (0x9C), public CSAFE short command.
         * Response: bytes 0-2, error code (least significant byte first).
         */
        getErrorCode(params: ICommandGetErrorCode): IBuffer;
    }
    interface ICommandGetOperationalState extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The operational state of the PM.
         *
         * Command: CSAFE_PM_GET_OPERATIONALSTATE (0x8F), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0: 0 reset, 1 ready, 2 workout, 3 warm-up, 4 race, 5 power off, 6 pause,
         * 7 invoke boot loader, 8 power off ship, 9 idle charge, 10 idle, 11 manufacturing test,
         * 12 firmware update, 13 drag factor, 100 drag factor calibration.
         */
        getOperationalState(params: ICommandGetOperationalState): IBuffer;
    }
    interface ICommandGetRowingState extends ICommandParamsBase {
        onDataReceived: (value: RowingState) => void;
    }
    interface IBuffer {
        /**
         * Is the user rowing (active) or not (inactive).
         *
         * Command: CSAFE_PM_GET_ROWINGSTATE (0x93), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0: 0 inactive, 1 active.
         */
        getRowingState(params: ICommandGetRowingState): IBuffer;
    }
    interface IScreenStateStatus {
        screenType: ScreenType;
        screenValue: ScreenValue;
        status: number;
    }
    interface ICommandGetScreenStateStatus extends ICommandParamsBase {
        onDataReceived: (value: IScreenStateStatus) => void;
    }
    interface IBuffer {
        /**
         * The status of the last screen state command (setScreenState). Poll it to know when
         * the PM has finished the command.
         *
         * Command: CSAFE_PM_GET_SCREENSTATESTATUS (0x86), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0 screen type, byte 1 screen value, byte 2 status
         * (0 inactive or done, 1 pending, 2 in progress).
         */
        getScreenStateStatus(params: ICommandGetScreenStateStatus): IBuffer;
    }
    interface ICommandGetStatus extends ICommandParamsBase {
        onDataReceived: (state: SlaveState) => void;
    }
    interface IBuffer {
        /**
         * The public CSAFE state of the PM (ready, idle, in use, finished ...).
         *
         * Command: CSAFE_GETSTATUS_CMD (0x80), public CSAFE short command.
         * Response: the status byte; the state is in the lowest 4 bits (mask 0x0F): 0 error, 1 ready,
         * 2 idle, 3 have id, 5 in use, 6 pause, 7 finished, 8 manual, 9 offline.
         */
        getStatus(params: ICommandGetStatus): IBuffer;
    }
    interface IBuffer {
        /**
         * Move the public CSAFE state machine to the finished state.
         *
         * Command: CSAFE_GOFINISHED_CMD (0x86), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        goFinished(params?: ICommandParamsBase): IBuffer;
    }
    interface IBuffer {
        /**
         * Move the public CSAFE state machine to the have id state. The PM returns to the idle
         * state after the have id timeout (see setTimeout, default 10 seconds).
         *
         * Command: CSAFE_GOHAVEID_CMD (0x83), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        goHaveId(params?: ICommandParamsBase): IBuffer;
    }
    interface IBuffer {
        /**
         * Move the public CSAFE state machine to the idle state.
         *
         * Command: CSAFE_GOIDLE_CMD (0x82), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        goIdle(params?: ICommandParamsBase): IBuffer;
    }
    interface IBuffer {
        /**
         * Move the public CSAFE state machine to the in use state. On the PM this is also allowed
         * from the ready state (besides idle and have id).
         *
         * Command: CSAFE_GOINUSE_CMD (0x85), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        goInUse(params?: ICommandParamsBase): IBuffer;
    }
    interface IBuffer {
        /**
         * Move the public CSAFE state machine to the ready state.
         *
         * Command: CSAFE_GOREADY_CMD (0x87), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        goReady(params?: ICommandParamsBase): IBuffer;
    }
    interface IBuffer {
        /**
         * Reset the public CSAFE state machine.
         *
         * Command: CSAFE_RESET_CMD (0x81), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        reset(params?: ICommandParamsBase): IBuffer;
    }
    interface ICommandSetScreenStateParams extends ICommandParamsBase {
        screenType: ScreenType;
        /** ScreenValue for screen type Workout, ScreenValueCsafe for screen type Csave */
        value: ScreenValue | ScreenValueCsafe;
    }
    interface IBuffer {
        /**
         * Change the screen of the PM, for example to start a programmed workout
         * (Workout, PrepareToRowWorkout) or to end the current one (Workout, TerminateWorkout).
         * Works on usb and bluetooth.
         * The PM answers at once, but handles the command later (its user interface runs at 2-5 Hz):
         * wait about a second, or poll getScreenStateStatus.
         *
         * Command: CSAFE_PM_SET_SCREENSTATE (0x13), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 screen type (0 none, 1 workout, 2 race, 3 csafe, 4 diagnostic, 5 manufacturing),
         * byte 1 screen value (ScreenValue for workout, ScreenValueCsafe for csafe).
         * Response: none, only the status byte of the frame.
         */
        setScreenState(params: ICommandSetScreenStateParams): IBuffer;
    }
    interface IBuffer {
        /**
         * Set the state timeout: the delay between entering the have id state and going back
         * to the idle state (default 10 seconds).
         *
         * Command: CSAFE_SETTIMEOUT_CMD (0x13), public CSAFE long command.
         * Sends: byte 0, state timeout.
         * Response: none, only the status byte of the frame.
         */
        setTimeout(params: ICommandSetStandardValue): IBuffer;
    }
    interface ICommandGetCadence extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The stroke rate (cadence).
         *
         * Command: CSAFE_GETCADENCE_CMD (0xA7), public CSAFE short command.
         * Response: bytes 0-1 stroke rate (least significant byte first), byte 2 units specifier
         * (not passed on).
         */
        getCadence(params: ICommandGetCadence): IBuffer;
    }
    interface ICommandDragFactor extends ICommandParamsBase {
        onDataReceived: (state: number) => void;
    }
    interface IBuffer {
        /**
         * The drag factor.
         *
         * Command: CSAFE_PM_GET_DRAGFACTOR (0xC1), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: byte 0, drag factor.
         */
        getDragFactor(params: ICommandDragFactor): IBuffer;
    }
    interface ICommandGetFlywheelSpeed extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The flywheel speed, in rpm.
         *
         * Command: CSAFE_PM_GET_FLYWHEELSPEED (0xEC), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: bytes 0-1, flywheel speed in rpm (most significant byte first).
         */
        getFlywheelSpeed(params: ICommandGetFlywheelSpeed): IBuffer;
    }
    interface ICommandGetPace extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The pace of the last stroke.
         *
         * Command: CSAFE_GETPACE_CMD (0xA6), public CSAFE short command.
         * Response: bytes 0-1 stroke pace (least significant byte first), byte 2 units specifier
         * (not passed on). The spec gives no unit.
         */
        getPace(params: ICommandGetPace): IBuffer;
    }
    interface ICommandGetPower extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The power of the last stroke, in watts.
         *
         * Command: CSAFE_GETPOWER_CMD (0xB4), public CSAFE short command.
         * Response: bytes 0-1 stroke watts (least significant byte first), byte 2 units specifier
         * (not passed on).
         */
        getPower(params: ICommandGetPower): IBuffer;
    }
    interface ICommandPowerCurve {
        onDataReceived: (curve: number[]) => void;
        onError?: ErrorHandler;
    }
    interface IBuffer {
        /**
         * The force curve of the last drive. The curve is read in blocks: this command sends itself
         * again until the end of the curve is found, and then passes the whole curve on.
         * The spec advises to poll getStrokeState until the recovery state, and then read the curve.
         *
         * Command: CSAFE_PM_GET_FORCEPLOTDATA (0x6B), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Sends: byte 0, block length in bytes (max 32, so 16 values; this command asks for 20).
         * Response: always 33 bytes. Byte 0 is the number of valid data bytes, followed by 16 bit
         * values, least significant byte first. The spec gives no unit.
         */
        getPowerCurve(params: ICommandPowerCurve): IBuffer;
    }
    interface ICommandGetStroke500mPace extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Pace per 500m of the last stroke.
         *
         * Command: CSAFE_PM_GET_STROKE_500M_PACE (0xA8), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, pace per 500m (most significant byte first).
         * The spec gives no unit; on a PM5 it is 0.01 seconds.
         */
        getStroke500mPace(params: ICommandGetStroke500mPace): IBuffer;
    }
    interface ICommandGetStrokeCaloricBurnRate extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Caloric burn rate of the last stroke, in calories per hour.
         *
         * Command: CSAFE_PM_GET_STROKE_CALORICBURNRATE (0xAA), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, stroke cals/hr (most significant byte first).
         */
        getStrokeCaloricBurnRate(params: ICommandGetStrokeCaloricBurnRate): IBuffer;
    }
    interface ICommandGetStrokePower extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Power of the last stroke, in watts.
         *
         * Command: CSAFE_PM_GET_STROKE_POWER (0xA9), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, stroke watts (most significant byte first).
         */
        getStrokePower(params: ICommandGetStrokePower): IBuffer;
    }
    interface ICommandGetStrokeRate extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Stroke rate, in strokes per minute.
         *
         * Command: CSAFE_PM_GET_STROKE_RATE (0xB3), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0, strokes/min.
         */
        getStrokeRate(params: ICommandGetStrokeRate): IBuffer;
    }
    interface ICommandGetStrokeRateState extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The stroke rate state.
         *
         * Command: CSAFE_PM_GET_STROKERATESTATE (0xC0), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0: 0 idle, 1 steady, 2 increasing, 3 decreasing.
         */
        getStrokeRateState(params: ICommandGetStrokeRateState): IBuffer;
    }
    interface ICommandStrokeState extends ICommandParamsBase {
        onDataReceived: (state: StrokeState) => void;
    }
    interface IBuffer {
        /**
         * The state of the current stroke.
         *
         * Command: CSAFE_PM_GET_STROKESTATE (0xBF), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: byte 0: 0 waiting for the flywheel to reach its minimum speed, 1 waiting for
         * the flywheel to accelerate, 2 driving, 3 dwelling after the drive, 4 recovery.
         */
        getStrokeState(params: ICommandStrokeState): IBuffer;
    }
    interface ICommandStrokeStats {
        onDataReceived: (strokeDistance: number, driveTime: number, strokeRecoveryTime: number, strokeCount: number) => void;
        onError?: ErrorHandler;
    }
    interface IBuffer {
        /**
         * Statistics of the last stroke. Passes on the stroke distance (divided by 100), the drive time,
         * the recovery time and the stroke count (drive counter).
         *
         * Command: CSAFE_PM_GET_STROKESTATS (0x6E), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Sends: byte 0, 0 (unused).
         * Response: bytes 0-1 stroke distance, byte 2 drive time, bytes 3-4 recovery time,
         * byte 5 stroke length, bytes 6-7 drive counter, bytes 8-9 peak drive force,
         * bytes 10-11 impulse drive force, bytes 12-13 average drive force, bytes 14-15 work per stroke.
         * The spec gives the 2 byte values most significant byte first; this command reads them
         * least significant byte first. The spec gives no units.
         */
        getStrokeStats(params: ICommandStrokeStats): IBuffer;
    }
    interface ICommandGetUserId extends ICommandParamsBase {
        onDataReceived: (value: string) => void;
    }
    interface IBuffer {
        /**
         * The user id, as ascii digits.
         *
         * Command: CSAFE_GETID_CMD (0x92), public CSAFE short command.
         * Response: one ascii digit per byte, most significant first. The number of digits
         * is the id digits setting (2-5, default 5); the default id is 00000.
         */
        getUserId(params: ICommandGetUserId): IBuffer;
    }
    interface IUserIdNumber {
        userNumber: number;
        userId: number;
    }
    interface ICommandGetUserIdNumber extends ICommandParamsBase {
        userNumber: number;
        onDataReceived: (value: IUserIdNumber) => void;
    }
    interface IBuffer {
        /**
         * The numeric user id of a user, the counterpart of setUserIdNumber.
         *
         * Command: CSAFE_PM_GET_USER_ID (0x54), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Sends: byte 0, user number.
         * Response: byte 0 user number, bytes 1-4 user id (most significant byte first).
         */
        getUserIdNumber(params: ICommandGetUserIdNumber): IBuffer;
    }
    interface ICommandGetUserIdString extends ICommandParamsBase {
        userNumber: number;
        onDataReceived: (value: string) => void;
    }
    interface IBuffer {
        /**
         * The user id string of a user (log card or internal user), as text.
         *
         * Command: CSAFE_PM_GET_USERIDSTRING (0x52), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Sends: byte 0, user number.
         * Response: bytes 0-9, user id (most significant byte first).
         */
        getUserIdString(params: ICommandGetUserIdString): IBuffer;
    }
    interface IUserInfo {
        weight: number;
        weightUnit: Unit;
        age: number;
        gender: number;
    }
    interface ICommandGetUserInfo extends ICommandParamsBase {
        onDataReceived: (value: IUserInfo) => void;
    }
    interface IBuffer {
        /**
         * The user information (weight, age, gender). On the PM the weight is fixed at 175 lbs;
         * age and gender are not supported.
         *
         * Command: CSAFE_GETUSERINFO_CMD (0xAB), public CSAFE short command.
         * Response: bytes 0-1 weight (least significant byte first), byte 2 units specifier,
         * byte 3 age, byte 4 gender.
         */
        getUserInfo(params: ICommandGetUserInfo): IBuffer;
    }
    interface IUserProfile {
        userNumber: number;
        weight: number;
        dobDay: number;
        dobMonth: number;
        dobYear: number;
        gender: number;
    }
    interface ICommandGetUserProfile extends ICommandParamsBase {
        userNumber: number;
        onDataReceived: (value: IUserProfile) => void;
    }
    interface IBuffer {
        /**
         * The profile (weight, date of birth, gender) of a user, the counterpart of setUserProfile.
         *
         * Command: CSAFE_PM_GET_USER_PROFILE (0x55), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Sends: byte 0, user number.
         * Response: byte 0 user number, bytes 1-2 weight, byte 3 birth day, byte 4 birth month,
         * bytes 5-6 birth year, byte 7 gender (2 byte values most significant byte first).
         * The spec gives no unit for the weight and no values for the gender.
         */
        getUserProfile(params: ICommandGetUserProfile): IBuffer;
    }
    interface ICommandSetUserIdNumberParams extends ICommandParamsBase {
        userNumber: number;
        userId: number;
    }
    interface IBuffer {
        /**
         * Set the numeric user id of a user.
         *
         * Command: CSAFE_PM_SET_USER_ID (0x29), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 user number, bytes 1-4 user id (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setUserIdNumber(params: ICommandSetUserIdNumberParams): IBuffer;
    }
    interface ICommandSetUserProfileParams extends ICommandParamsBase {
        userNumber: number;
        weight: number;
        dobDay: number;
        dobMonth: number;
        dobYear: number;
        gender: number;
    }
    interface IBuffer {
        /**
         * Set the profile (weight, date of birth, gender) of a user.
         *
         * Command: CSAFE_PM_SET_USER_PROFILE (0x2A), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 user number, bytes 1-2 weight, byte 3 birth day, byte 4 birth month,
         * bytes 5-6 birth year, byte 7 gender (2 byte values most significant byte first).
         * The spec gives no unit for the weight and no values for the gender.
         * Response: none, only the status byte of the frame.
         */
        setUserProfile(params: ICommandSetUserProfileParams): IBuffer;
    }
    interface ICommandGetCalories extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Total calories of the workout.
         *
         * Command: CSAFE_GETCALORIES_CMD (0xA3), public CSAFE short command.
         * Response: bytes 0-1, total calories (least significant byte first).
         */
        getCalories(params: ICommandGetCalories): IBuffer;
    }
    interface ICommandGetHorizontal extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The horizontal distance of the workout, without its unit (see getDistance).
         *
         * Command: CSAFE_GETHORIZONTAL_CMD (0xA1), public CSAFE short command.
         * Response: bytes 0-1 horizontal distance (least significant byte first), byte 2 units specifier
         * (not passed on).
         */
        getHorizontal(params: ICommandGetHorizontal): IBuffer;
    }
    interface ICommandGetLastRestDistance extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Distance of the last rest interval.
         *
         * Command: CSAFE_PM_GET_LAST_RESTDISTANCE (0xBD), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, last rest interval distance (most significant byte first).
         * The spec gives no unit; on a PM5 it is meters.
         */
        getLastRestDistance(params: ICommandGetLastRestDistance): IBuffer;
    }
    interface ICommandGetProgram extends ICommandParamsBase {
        onDataReceived: (value: Program) => void;
    }
    interface IBuffer {
        /**
         * The programmed or pre-stored workout number, the counterpart of setProgram.
         *
         * Command: CSAFE_GETPROGRAM_CMD (0xA4), public CSAFE short command.
         * Response: byte 0: 0 programmed, 1-5 standard list, 6-10 custom list, 11-15 favorites.
         */
        getProgram(params: ICommandGetProgram): IBuffer;
    }
    interface ICommandGetProjectedWorkDistance extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Projected work distance.
         *
         * Command: CSAFE_PM_GET_PROJECTED_WORKDISTANCE (0xA5), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, projected work distance (most significant byte first).
         * The spec gives no unit; on a PM5 it is meters.
         */
        getProjectedWorkDistance(params: ICommandGetProjectedWorkDistance): IBuffer;
    }
    interface ICommandGetProjectedWorkTime extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Projected work time.
         *
         * Command: CSAFE_PM_GET_PROJECTED_WORKTIME (0xA1), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, projected work time (most significant byte first).
         * The spec gives no unit; on a PM5 it is 0.01 seconds.
         */
        getProjectedWorkTime(params: ICommandGetProjectedWorkTime): IBuffer;
    }
    interface ICommandGetRestDistance extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Rest distance.
         *
         * Command: CSAFE_PM_GET_RESTDISTANCE (0xA6), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-1, rest distance (most significant byte first).
         * The spec gives no unit; on a PM5 it is meters.
         */
        getRestDistance(params: ICommandGetRestDistance): IBuffer;
    }
    interface ICommandGetTargetPaceTime extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Target pace time, the counterpart of setTargetPaceTime.
         *
         * Command: CSAFE_PM_GET_TARGETPACETIME (0xBE), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, target pace time (most significant byte first), in 0.01 seconds
         * (the unit of setTargetPaceTime).
         */
        getTargetPaceTime(params: ICommandGetTargetPaceTime): IBuffer;
    }
    interface ICommandGetTotalAvg500mPace extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Average pace per 500m of the workout.
         *
         * Command: CSAFE_PM_GET_TOTAL_AVG_500MPACE (0xAF), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, total average pace per 500m (most significant byte first).
         * The spec gives no unit; on a PM5 it is 0.01 seconds.
         */
        getTotalAvg500mPace(params: ICommandGetTotalAvg500mPace): IBuffer;
    }
    interface ICommandGetTotalAvgCaloricBurnRate extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Average caloric burn rate of the workout, in calories per hour.
         *
         * Command: CSAFE_PM_GET_TOTAL_AVG_CALORICBURNRATE (0xB1), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, total average cals/hr (most significant byte first).
         */
        getTotalAvgCaloricBurnRate(params: ICommandGetTotalAvgCaloricBurnRate): IBuffer;
    }
    interface ICommandGetTotalAvgCalories extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Average calories of the workout.
         *
         * Command: CSAFE_PM_GET_TOTAL_AVG_CALORIES (0xB2), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, total average calories (most significant byte first).
         */
        getTotalAvgCalories(params: ICommandGetTotalAvgCalories): IBuffer;
    }
    interface ICommandGetTotalAvgPower extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Average power of the workout, in watts.
         *
         * Command: CSAFE_PM_GET_TOTAL_AVG_POWER (0xB0), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, total average watts (most significant byte first).
         */
        getTotalAvgPower(params: ICommandGetTotalAvgPower): IBuffer;
    }
    interface ICommandGetTotalAvgStrokeRate extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Average stroke rate of the workout, in strokes per minute.
         *
         * Command: CSAFE_PM_GET_TOTAL_AVG_STROKERATE (0xB5), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0, total average strokes/min.
         */
        getTotalAvgStrokeRate(params: ICommandGetTotalAvgStrokeRate): IBuffer;
    }
    interface ICommandGetTotalRestDistance extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Total rest distance of the workout.
         *
         * Command: CSAFE_PM_GET_TOTAL_RESTDISTANCE (0xA7), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, total rest distance (most significant byte first).
         * The spec gives no unit; on a PM5 it is meters.
         */
        getTotalRestDistance(params: ICommandGetTotalRestDistance): IBuffer;
    }
    interface ICommandGetTotalRestTime extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Total rest time of the workout.
         *
         * Command: CSAFE_PM_GET_TOTAL_RESTTIME (0xA2), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, total rest time (most significant byte first).
         * The spec gives no unit; on a PM5 it is 0.01 seconds.
         */
        getTotalRestTime(params: ICommandGetTotalRestTime): IBuffer;
    }
    interface ICommandGetTotalWorkDistance extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * Total work distance of the workout.
         *
         * Command: CSAFE_PM_GET_TOTAL_WORKDISTANCE (0xA4), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: bytes 0-3, total work distance (most significant byte first).
         * The spec gives no unit; on a PM5 it is meters.
         */
        getTotalWorkDistance(params: ICommandGetTotalWorkDistance): IBuffer;
    }
    interface ICommandGetWork extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The work time of the workout, passed on in milliseconds (whole seconds).
         *
         * Command: CSAFE_GETTWORK_CMD (0xA0), public CSAFE short command.
         * Response: byte 0 hours, byte 1 minutes, byte 2 seconds.
         */
        getWork(params: ICommandGetWork): IBuffer;
    }
    interface ICommandWorkDistance extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The work distance of the workout.
         *
         * Command: CSAFE_PM_GET_WORKDISTANCE (0xA3), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: bytes 0-3 work distance (least significant byte first), byte 4 fractional work
         * distance. The spec gives no units; this command divides both by 10.
         */
        getWorkDistance(params: ICommandWorkDistance): IBuffer;
    }
    interface ICommandGetWorkOther extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The work other value (calories or watt minutes for those workout types).
         *
         * Command: CSAFE_PM_GET_WORKOTHER (0xE9), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: bytes 0-3, work other (most significant byte first). The spec does not describe it.
         */
        getWorkOther(params: ICommandGetWorkOther): IBuffer;
    }
    interface ICommandWorkTime extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The work time of the workout, passed on in milliseconds.
         *
         * Command: CSAFE_PM_GET_WORKTIME (0xA0), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: bytes 0-3 work time (least significant byte first), byte 4 fractional work time.
         * The spec gives no units; this command reads both as 0.01 seconds.
         */
        getWorkTime(params: ICommandWorkTime): IBuffer;
    }
    interface IWorkoutDuration {
        durationType: WorkoutDurationType;
        value: number;
    }
    interface ICommandGetWorkoutDuration extends ICommandParamsBase {
        onDataReceived: (value: IWorkoutDuration) => void;
    }
    interface IBuffer {
        /**
         * The programmed workout duration, the counterpart of setWorkoutDuration.
         *
         * Command: CSAFE_PM_GET_WORKOUTDURATION (0xE8), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0 duration type (0 time, 0x40 calories, 0x80 distance, 0xC0 watt-minutes),
         * bytes 1-4 duration (most significant byte first).
         */
        getWorkoutDuration(params: ICommandGetWorkoutDuration): IBuffer;
    }
    interface ICommandGetWorkoutIntervalCount extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The workout interval count.
         *
         * Command: CSAFE_PM_GET_WORKOUTINTERVALCOUNT (0x9F), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: byte 0, workout interval count.
         */
        getWorkoutIntervalCount(params: ICommandGetWorkoutIntervalCount): IBuffer;
    }
    interface ICommandGetWorkoutIntervalRestTime extends ICommandParamsBase {
        onDataReceived: (value: number) => void;
    }
    interface IBuffer {
        /**
         * The rest time of the interval.
         *
         * Command: CSAFE_PM_GET_RESTTIME (0xCF), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: bytes 0-1, rest time (least significant byte first). The spec gives no unit.
         */
        getWorkoutIntervalRestTime(params: ICommandGetWorkoutIntervalRestTime): IBuffer;
    }
    interface ICommandGetWorkoutIntervalType extends ICommandParamsBase {
        onDataReceived: (value: IntervalType) => void;
    }
    interface IBuffer {
        /**
         * The type of the current interval.
         *
         * Command: CSAFE_PM_GET_INTERVALTYPE (0x8E), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: byte 0, interval type (see IntervalType; 255 means none).
         */
        getWorkoutIntervalType(params: ICommandGetWorkoutIntervalType): IBuffer;
    }
    interface ICommandGetWorkoutState extends ICommandParamsBase {
        onDataReceived: (value: WorkoutState) => void;
    }
    interface IBuffer {
        /**
         * The state of the workout.
         *
         * Command: CSAFE_PM_GET_WORKOUTSTATE (0x8D), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: byte 0: 0 wait to begin, 1 workout row, 2 countdown pause, 3 interval rest,
         * 4 interval work time, 5 interval work distance, 6 interval rest end to work time,
         * 7 interval rest end to work distance, 8 interval work time to rest,
         * 9 interval work distance to rest, 10 workout end, 11 terminate, 12 workout logged, 13 rearm.
         */
        getWorkoutState(params: ICommandGetWorkoutState): IBuffer;
    }
    interface ICommandGetWorkoutType extends ICommandParamsBase {
        onDataReceived: (value: WorkoutType) => void;
    }
    interface IBuffer {
        /**
         * The type of the workout, the counterpart of setWorkoutType.
         *
         * Command: CSAFE_PM_GET_WORKOUTTYPE (0x89), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: byte 0, workout type (see WorkoutType).
         */
        getWorkoutType(params: ICommandGetWorkoutType): IBuffer;
    }
    interface ICommandsetConfigureWorkoutParams extends ICommandParamsBase {
        programmingMode: boolean;
    }
    interface IBuffer {
        /**
         * Enable or disable the workout programming mode. In the examples of the spec it is sent
         * after the parameters of the workout (or of each interval), followed by
         * setScreenState(Workout, PrepareToRowWorkout).
         *
         * Command: CSAFE_PM_CONFIGURE_WORKOUT (0x14), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 programming mode (0 disable, 1 enable).
         * Response: none, only the status byte of the frame.
         */
        setConfigureWorkout(params: ICommandsetConfigureWorkoutParams): IBuffer;
    }
    interface ICommandDistanceParams extends ICommandSetStandardValue {
        unit: Unit;
    }
    interface IBuffer {
        /**
         * Set the horizontal distance goal of a public CSAFE workout.
         * Limits: 100 m to 50,000 m (100,000 m on a PM5 BikeErg). The PM checks the limits when setProgram is sent with Programmed (0); if a value is out of range, the whole workout is rejected (status PrevReject).
         *
         * Command: CSAFE_SETHORIZONTAL_CMD (0x21), public CSAFE long command.
         * Sends: bytes 0-1 distance (least significant byte first), byte 2 units specifier
         * (for example 0x21 km).
         * Response: none, only the status byte of the frame.
         */
        setDistance(params: ICommandDistanceParams): IBuffer;
    }
    interface ICommandsIntervalTypeParams extends ICommandParamsBase {
        value: IntervalType;
    }
    interface IBuffer {
        /**
         * Set the type of the interval that is being programmed (variable interval workouts).
         *
         * Command: CSAFE_PM_SET_INTERVALTYPE (0x17), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0: 0 time, 1 distance, 2 rest, 3 time with undefined rest,
         * 4 distance with undefined rest, 5 undefined rest, 6 calorie, 7 calorie with undefined rest,
         * 8 watt-minute, 9 watt-minute with undefined rest.
         * Response: none, only the status byte of the frame.
         */
        setIntervalType(params: ICommandsIntervalTypeParams): IBuffer;
    }
    interface ICommandPowerParams extends ICommandSetStandardValue {
        unit: Unit;
    }
    interface IBuffer {
        /**
         * Set the power goal of a public CSAFE workout. On the PM this also sets the target pace
         * of the pace boat, for all display units.
         *
         * Command: CSAFE_SETPOWER_CMD (0x34), public CSAFE long command.
         * Sends: bytes 0-1 stroke watts (least significant byte first), byte 2 units specifier
         * (0x58 watts).
         * Response: none, only the status byte of the frame.
         */
        setPower(params: ICommandPowerParams): IBuffer;
    }
    interface ICommandProgramParams extends ICommandParamsBase {
        value: Program;
    }
    interface IBuffer {
        /**
         * Select the workout: Programmed (0) uses the goals set before with the public commands
         * (setWork, setDistance, setPower ...), 1-5 the standard list, 6-10 the custom list,
         * 11-15 the favorites.
         * The PM checks the limits when setProgram is sent with Programmed (0); if a value is out of range, the whole workout is rejected (status PrevReject).
         *
         * Command: CSAFE_SETPROGRAM_CMD (0x24), public CSAFE long command.
         * Sends: byte 0 workout number, byte 1 unused (0).
         * Response: none, only the status byte of the frame.
         */
        setProgram(params: ICommandProgramParams): IBuffer;
    }
    interface ICommandsetRestDurationParams extends ICommandParamsBase {
        value: number;
    }
    interface IBuffer {
        /**
         * Set the rest time of a (fixed or variable) interval workout, in seconds.
         *
         * Command: CSAFE_PM_SET_RESTDURATION (0x04), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: bytes 0-1, rest duration (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setRestDuration(params: ICommandsetRestDurationParams): IBuffer;
    }
    interface ICommandSetSplitDurationParams extends ICommandParamsBase {
        durationType: WorkoutDurationType;
        value: number;
    }
    interface IBuffer {
        /**
         * Set the split duration of the workout: time in 0.01 seconds, distance in meters,
         * calories in calories.
         * Limits: at least 20 seconds or 100 m, and at most 30 splits per workout (PM3/PM4) or
         * 50 (PM5); not longer than the workout goal.
         * For a variable interval workout with undefined rest, set a split distance of 0.
         *
         * Command: CSAFE_PM_SET_SPLITDURATION (0x05), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 duration type (0 time, 0x40 calories, 0x80 distance, 0xC0 watt-minutes),
         * bytes 1-4 duration (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setSplitDuration(params: ICommandSetSplitDurationParams): IBuffer;
    }
    interface ICommandsetTargetAverageWattParams extends ICommandParamsBase {
        value: number;
    }
    interface IBuffer {
        /**
         * Set the target average power, in watts.
         *
         * Command: CSAFE_PM_SET_TARGETAVGWATTS (0x15), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: bytes 0-1, average watts (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setTargetAverageWatt(params: ICommandsetTargetAverageWattParams): IBuffer;
    }
    interface ICommandssTargetCaloriesPerHourParams extends ICommandParamsBase {
        value: number;
    }
    interface IBuffer {
        /**
         * Set the target caloric burn rate, in calories per hour.
         *
         * Command: CSAFE_PM_SET_TARGETCALSPERHR (0x16), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: bytes 0-1, cals/hr (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setTargetCaloriesPerHour(params: ICommandssTargetCaloriesPerHourParams): IBuffer;
    }
    interface ICommandSetTargetPaceTimeParams extends ICommandParamsBase {
        value: number;
    }
    interface IBuffer {
        /**
         * Set the target pace time, in 0.01 seconds (1:40 is 10000).
         *
         * Command: CSAFE_PM_SET_TARGETPACETIME (0x06), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: bytes 0-3, pace time (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setTargetPaceTime(params: ICommandSetTargetPaceTimeParams): IBuffer;
    }
    interface IBuffer {
        /**
         * Set the total calories goal of a public CSAFE workout. The spec notes that on the PM
         * a power goal (setPower) is enough to set the target pace for all display units.
         *
         * Command: CSAFE_SETCALORIES_CMD (0x23), public CSAFE long command.
         * Sends: bytes 0-1, total calories (least significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setTotalCalories(params: ICommandSetStandardValue): IBuffer;
    }
    interface IBuffer {
        /**
         * Set the time goal of a public CSAFE workout.
         * Limits: 0:00:20 to 9:59:59. The PM checks the limits when setProgram is sent with Programmed (0); if a value is out of range, the whole workout is rejected (status PrevReject).
         *
         * Command: CSAFE_SETTWORK_CMD (0x20), public CSAFE long command.
         * Sends: byte 0 hours, byte 1 minutes, byte 2 seconds.
         * Response: none, only the status byte of the frame.
         */
        setWork(params: ICommandTimeParams): IBuffer;
    }
    interface ICommandSetWorkoutDurationParams extends ICommandParamsBase {
        durationType: WorkoutDurationType;
        value: number;
    }
    interface IBuffer {
        /**
         * Set the duration of the workout (or of the interval being programmed): time in
         * 0.01 seconds, distance in meters, calories in calories.
         * When using usb you need to authenticate first (setAuthenticationPassword), please contact
         * Concept2 for this.
         *
         * Command: CSAFE_PM_SET_WORKOUTDURATION (0x03), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0 duration type (0 time, 0x40 calories, 0x80 distance, 0xC0 watt-minutes),
         * bytes 1-4 duration (most significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setWorkoutDuration(params: ICommandSetWorkoutDurationParams): IBuffer;
    }
    interface ICommandsWorkoutIntervalCountParams extends ICommandParamsBase {
        value: number;
    }
    interface IBuffer {
        /**
         * Set the index of the interval that is being programmed, for a variable interval workout.
         * The first interval has index 0. Send it before the parameters of each interval.
         *
         * Command: CSAFE_PM_SET_WORKOUTINTERVALCOUNT (0x18), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0, interval count (index).
         * Response: none, only the status byte of the frame.
         */
        setWorkoutIntervalCount(params: ICommandsWorkoutIntervalCountParams): IBuffer;
    }
    interface ICommandSetWorkoutTypeParams extends ICommandParamsBase {
        value: WorkoutType;
    }
    interface IBuffer {
        /**
         * Set the type of the workout.
         *
         * Command: CSAFE_PM_SET_WORKOUTTYPE (0x01), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0, workout type (see WorkoutType): 0 just row, 1 just row with splits,
         * 2 fixed distance, 3 fixed distance with splits, 4 fixed time, 5 fixed time with splits,
         * 6 fixed time interval, 7 fixed distance interval, 8 variable interval,
         * 9 variable interval with undefined rest, 10 fixed calorie with splits,
         * 11 fixed watt-minute with splits, 12 fixed calorie interval.
         * Response: none, only the status byte of the frame.
         */
        setWorkoutType(params: ICommandSetWorkoutTypeParams): IBuffer;
    }
}
declare namespace ergometer {
    interface SendBufferQueued {
        commandArray: number[];
        resolve: () => void;
        reject: (e: any) => void;
        rawCommandBuffer: csafe.IRawCommand[];
    }
    interface ParsedCSafeCommand {
        command: number;
        detailCommand: number;
        data: Uint8Array;
    }
    const enum FrameState {
        initial = 0,
        statusByte = 1,
        parseCommand = 2,
        parseCommandLength = 3,
        parseDetailCommand = 4,
        parseDetailCommandLength = 5,
        parseCommandData = 6
    }
    interface PowerCurveEvent extends pubSub.ISubscription {
        (data: number[]): void;
    }
    class WaitResponseBuffer implements csafe.IResponseBuffer {
        command: number;
        commandDataIndex: number;
        commandData: Uint8Array;
        frameState: FrameState;
        nextDataLength: number;
        detailCommand: number;
        statusByte: number;
        /** true when the status byte of a response frame is received */
        statusByteReceived: boolean;
        monitorStatus: csafe.SlaveState;
        prevFrameState: csafe.PrevFrameState;
        calcCheck: number;
        private _monitor;
        private _commands;
        _resolve: () => void;
        _responseState: number;
        private _timeOutHandle;
        stuffByteActive: boolean;
        /** @deprecated only valid within one packet, use remainingCommandBytes */
        endCommand: number;
        /** bytes of the current wrapper command which are not yet parsed, also valid over multiple packets */
        remainingCommandBytes: number;
        get commands(): csafe.IRawCommand[];
        removeRemainingCommands(): void;
        private timeOut;
        constructor(monitor: PerformanceMonitorBase, resolve: () => void, reject: (e: any) => void, commands: csafe.IRawCommand[], timeOut: number);
        remove(): void;
        processedBuffer(): void;
        removedWithError(e: any): void;
        receivedCSaveCommand(parsed: ParsedCSafeCommand): void;
    }
    /** the error of a csafe buffer when the monitor does not answer in time */
    const CSAFE_TIME_OUT_ERROR = "Time out buffer";
    /**
     *
     * Usage:
     *
     * Create this class to acess the performance data
     *   var performanceMonitor= new ergometer.PerformanceMonitor();
     *
     * after this connect to the events to get data
     *   performanceMonitor.rowingGeneralStatusEvent.sub(this,this.onRowingGeneralStatus);
     * On some android phones you can connect to a limited number of events. Use the multiplex property to overcome
     * this problem. When the multi plex mode is switched on the data send to the device can be a a bit different, see
     * the documentation in the properties You must set the multi plex property before connecting
     *   performanceMonitor.multiplex=true;
     *
     * to start the connection first start scanning for a device,
     * you should call when the cordova deviceready event is called (or later)
     *   performanceMonitor.startScan((device : ergometer.DeviceInfo) : boolean => {
     *      //return true when you want to connect to the device
     *       return device.name=='My device name';
     *   });
     *  to connect at at a later time
     *    performanceMonitor.connectToDevice('my device name');
     *  the devices which where found during the scan are collected in
     *    performanceMonitor.devices
     *  when you connect to a device the scan is stopped, when you want to stop the scan earlier you need to call
     *    performanceMonitor.stopScan
     *
     */
    class PerformanceMonitorBase extends MonitorBase {
        private _waitResonseBuffers;
        protected _powerCurve: number[];
        protected _splitCommandsWhenToBigErrorMessage: boolean;
        protected _receivePartialBuffers: boolean;
        private _powerCurveEvent;
        private _checksumCheckEnabled;
        protected _commandTimeout: number;
        sortCommands: boolean;
        private _sendBufferQueue;
        protected initialize(): void;
        removeResponseBuffer(buffer: WaitResponseBuffer): void;
        protected enableDisableNotification(): Promise<void>;
        /**
         * returns error and other log information. Some errors can only be received using the logEvent
         * @returns {pubSub.Event<LogEvent>}
         */
        get powerCurveEvent(): pubSub.Event<PowerCurveEvent>;
        get powerCurve(): number[];
        protected clearAllBuffers(): void;
        protected beforeConnected(): void;
        protected clearWaitResponseBuffers(): void;
        protected driver_write(data: ArrayBufferView): Promise<void>;
        /**
         *  send everyt thing which is put into the csave buffer
         *
         * @param success
         * @param error
         * @returns {Promise<void>|Promise} use promis instead of success and error function
         */
        sendCSafeBuffer(csafeBuffer: csafe.IBuffer): Promise<void>;
        protected checkSendBufferAtEnd(): void;
        protected checkSendBuffer(): void;
        protected sendBufferFromQueue(sendData: SendBufferQueued): void;
        protected sendCsafeCommands(byteArray: number[]): Promise<void>;
        protected moveToNextBuffer(): WaitResponseBuffer;
        handeReceivedDriverData(dataView: DataView): void;
        /**
         * detail commands which only set a value: long push 0x00-0x4F and short push 0xD0-0xEF.
         * The reply on these is only the command id without length and data.
         * Within the proprietary get wrappers (GETPMCFG/GETPMDATA) everything is a get, also the
         * 0xE8-0xEF range (workout duration, extended hrm, erg machine type ...).
         * A few set commands do return data (spec: authentication result, bytes written).
         */
        protected isWrapperCommand(command: number): boolean;
        /** pass the received data (can be empty) to the waiting command and go to the next command in the frame */
        protected deliverCommandData(waitBuffer: WaitResponseBuffer): void;
        protected isDetailSetCommand(command: number, detailCommand: number): boolean;
        protected getPacketSize(): number;
        newCsafeBuffer(): csafe.IBuffer;
    }
}
declare namespace ergometer.usb {
    const USB_CSAVE_SIZE = 120;
    const WRITE_BUF_SIZE = 121;
    const REPORT_TYPE = 2;
    const CONCEPT2_VENDOR_ID = 6052;
    type DisconnectFunc = () => void;
    type Devices = IDevice[];
    interface IDevice {
        readonly vendorId: number;
        readonly productId: number;
        readonly productName: string;
        readonly serialNumber: string;
        open(disconnect: () => void, error: (err: any) => void, receiveData: (data: DataView) => void): Promise<void>;
        close(): Promise<void>;
        sendData(data: ArrayBuffer): Promise<void>;
    }
    interface IDriver {
        requestDevics(): Promise<Devices>;
    }
    class DeviceNodeHid implements IDevice {
        private _disconnect;
        private _onError;
        private _deviceInfo;
        private _hid;
        vendorId: number;
        productId: number;
        productName: string;
        serialNumber: string;
        constructor(deviceInfo: any);
        callError(err: any): void;
        private _receiveData;
        open(disconnect: DisconnectFunc, error: (err: any) => void, receiveData: (data: DataView) => void): Promise<void>;
        close(): Promise<void>;
        sendData(data: ArrayBuffer): Promise<void>;
        readData(): void;
    }
    class DriverNodeHid implements IDriver {
        requestDevics(): Promise<Devices>;
    }
    class DeviceWebHid implements IDevice {
        private _disconnect;
        private _onError;
        private _deviceInfo;
        vendorId: number;
        productId: number;
        productName: string;
        serialNumber: string;
        constructor(deviceInfo: any);
        callError(err: any): void;
        private disconnected;
        private received;
        private _receiveData;
        open(disconnect: DisconnectFunc, error: (err: any) => void, receiveData: (data: DataView) => void): Promise<void>;
        private detachDisconnect;
        close(): Promise<void>;
        sendData(data: ArrayBuffer): Promise<void>;
        private receivedReport;
    }
    class DriverWebHid implements IDriver {
        requestDevics(): Promise<Devices>;
    }
    class DeviceCordovaHid implements IDevice {
        private _device;
        private _disconnect;
        private _onError;
        vendorId: number;
        productId: number;
        productName: string;
        serialNumber: string;
        constructor(device: any);
        callError(err: any): void;
        private disconnected;
        private _receiveData;
        open(disconnect: DisconnectFunc, error: (err: any) => void, receiveData: (data: DataView) => void): Promise<void>;
        close(): Promise<void>;
        sendData(data: ArrayBuffer): Promise<void>;
    }
    class DriverCordovaHid implements IDriver {
        requestDevics(): Promise<Devices>;
    }
}
declare namespace ergometer {
    class UsbDevice {
        vendorId: number;
        productId: number;
        productName: string;
        serialNumber: string;
    }
    type UsbDevices = UsbDevice[];
    interface StrokeStateChangedEvent extends pubSub.ISubscription {
        (oldState: StrokeState, newState: StrokeState, duration: number): void;
    }
    interface TrainingDataEvent extends pubSub.ISubscription {
        (data: TrainingData): void;
    }
    interface StrokeDataEvent extends pubSub.ISubscription {
        (data: StrokeData): void;
    }
    class StrokeData {
        dragFactor: number;
        workDistance: number;
        workTime: number;
        splitTime: number;
        power: number;
        strokesPerMinuteAverage: number;
        strokesPerMinute: number;
        distance: number;
        totCalories: number;
        caloriesPerHour: number;
        heartRate: number;
        strokeDistance: number;
        driveTime: number;
        strokeRecoveryTime: number;
        strokeCount: number;
    }
    class TrainingData {
        workoutType: WorkoutType;
        duration: number;
        distance: number;
        workoutState: WorkoutState;
        workoutIntervalCount: number;
        intervalType: IntervalType;
        restTime: number;
        endDistance: number;
        endDuration: number;
    }
    class PerformanceMonitorUsb extends PerformanceMonitorBase {
        private _driver;
        private _device;
        private _nSPMReads;
        private _nSPM;
        private _strokeStateEvent;
        private _trainingDataEvent;
        private _strokeDataEvent;
        private _strokeData;
        private _trainingData;
        private _strokeState;
        private _lastTrainingTime;
        private _lastLowResUpdate;
        get strokeData(): StrokeData;
        get trainingData(): TrainingData;
        get strokeState(): StrokeState;
        get device(): usb.IDevice;
        get strokeStateEvent(): pubSub.Event<StrokeStateChangedEvent>;
        get trainingDataEvent(): pubSub.Event<TrainingDataEvent>;
        get strokeDataEvent(): pubSub.Event<StrokeDataEvent>;
        static canUseNodeHid(): boolean;
        static canUseWebHid(): boolean;
        static canUseCordovaHid(): boolean;
        static canUseUsb(): boolean;
        protected initialize(): void;
        private initDriver;
        private checkInitDriver;
        get driver(): usb.IDriver;
        set driver(value: usb.IDriver);
        protected driver_write(data: ArrayBufferView): Promise<void>;
        private receiveData;
        sendCSafeBuffer(csafeBuffer: csafe.IBuffer): Promise<void>;
        requestDevics(): Promise<UsbDevices>;
        disconnect(): void;
        private disconnected;
        connectToDevice(device: UsbDevice): Promise<void>;
        protected getPacketSize(): number;
        protected highResolutionUpdate(): Promise<void>;
        private handlePowerCurve;
        protected connected(): void;
        private _autoUpdating;
        private listeningToEvents;
        protected autoUpdate(first?: boolean): void;
        protected isWaiting(): boolean;
        protected nextAutoUpdate(): void;
        protected update(): Promise<void>;
        private _startPhaseTime;
        protected calcStrokeStateDuration(): number;
        protected lowResolutionUpdate(): Promise<void>;
        protected newStrokeState(state: StrokeState): void;
        protected trainingDataUpdate(): Promise<void>;
        private resetStartRowing;
    }
}
declare namespace ergometer.ble {
    /**
     * Created by tijmen on 01-02-16.
     */
    interface IDevice {
        address: string;
        name: string;
        rssi: number;
        _internalDevice: any;
    }
    interface IFoundFunc {
        (device: IDevice): void;
    }
    interface IDriver {
        startScan(foundFn?: IFoundFunc): Promise<void>;
        stopScan(): void;
        connect(device: IDevice, disconnectFn: () => void): Promise<void>;
        disconnect(): void;
        writeCharacteristic(serviceUIID: string, characteristicUUID: string, data: ArrayBufferView): Promise<void>;
        readCharacteristic(serviceUIID: string, characteristicUUID: string): Promise<ArrayBuffer>;
        enableNotification(serviceUIID: string, characteristicUUID: string, receive: (data: ArrayBuffer) => void): Promise<void>;
        disableNotification(serviceUIID: string, characteristicUUID: string): Promise<void>;
    }
    class DriverBleat implements IDriver {
        private _device;
        private getCharacteristic;
        connect(device: IDevice, disconnectFn: () => void): Promise<void>;
        disconnect(): void;
        startScan(foundFn?: IFoundFunc): Promise<void>;
        stopScan(): Promise<void>;
        writeCharacteristic(serviceUIID: string, characteristicUUID: string, data: ArrayBufferView): Promise<void>;
        readCharacteristic(serviceUIID: string, characteristicUUID: string): Promise<ArrayBuffer>;
        enableNotification(serviceUIID: string, characteristicUUID: string, receive: (data: ArrayBuffer) => void): Promise<void>;
        disableNotification(serviceUIID: string, characteristicUUID: string): Promise<void>;
    }
    class DriverSimpleBLE implements IDriver {
        connect(device: IDevice, disconnectFn: () => void): Promise<void>;
        disconnect(): void;
        startScan(foundFn?: IFoundFunc): Promise<void>;
        stopScan(): Promise<void>;
        writeCharacteristic(serviceUIID: string, characteristicUUID: string, data: ArrayBufferView): Promise<void>;
        readCharacteristic(serviceUIID: string, characteristicUUID: string): Promise<ArrayBuffer>;
        enableNotification(serviceUIID: string, characteristicUUID: string, receive: (data: ArrayBuffer) => void): Promise<void>;
        disableNotification(serviceUIID: string, characteristicUUID: string): Promise<void>;
    }
    function hasWebBlueTooth(): boolean;
    class DriverWebBlueTooth implements IDriver {
        private _performanceMonitor;
        private _scanServices;
        private _scanOptionalServices;
        private _device;
        private _server;
        private _disconnectFn;
        private _listenerMap;
        private _listerCharacteristicMap;
        constructor(_performanceMonitor: MonitorBase, _scanServices: string[], _scanOptionalServices: string[]);
        private getCharacteristic;
        private onDisconnected;
        private clearConnectionVars;
        connect(device: IDevice, disconnectFn: () => void): Promise<void>;
        disconnect(): void;
        startScan(foundFn?: IFoundFunc): Promise<void>;
        stopScan(): Promise<void>;
        writeCharacteristic(serviceUIID: string, characteristicUUID: string, data: ArrayBufferView): Promise<void>;
        readCharacteristic(serviceUIID: string, characteristicUUID: string): Promise<ArrayBuffer>;
        private onCharacteristicValueChanged;
        enableNotification(serviceUIID: string, characteristicUUID: string, receive: (data: ArrayBuffer) => void): Promise<void>;
        disableNotification(serviceUIID: string, characteristicUUID: string): Promise<void>;
    }
    interface IRecordDevice {
        address: string;
        name: string;
        rssi: number;
    }
    interface IRecordCharacteristic {
        serviceUIID: string;
        characteristicUUID: string;
        data?: string;
    }
    enum RecordingEventType {
        startScan = 0,
        scanFoundFn = 1,
        stopScan = 2,
        connect = 3,
        disconnectFn = 4,
        disconnect = 5,
        writeCharacteristic = 6,
        readCharacteristic = 7,
        enableNotification = 8,
        notificationReceived = 9,
        disableNotification = 10
    }
    interface IRecordingItem {
        timeStamp: number;
        eventType: string;
        timeStampReturn?: number;
        data?: IRecordCharacteristic | IRecordDevice;
        error?: any;
    }
    class RecordingDriver implements IDriver {
        private _realDriver;
        private _startTime;
        private _events;
        _performanceMonitor: MonitorBase;
        constructor(performanceMonitor: MonitorBase, realDriver: IDriver);
        protected getRelativeTime(): number;
        addRecording(eventType: RecordingEventType, data?: IRecordCharacteristic | IRecordDevice): IRecordingItem;
        get events(): IRecordingItem[];
        set events(value: IRecordingItem[]);
        clear(): void;
        startRecording(): void;
        protected recordResolveFunc(resolve: () => void, rec: IRecordingItem): () => void;
        protected recordResolveBufferFunc(resolve: (data: ArrayBuffer) => void, rec: IRecordingItem): (data: ArrayBuffer) => void;
        protected recordErrorFunc(reject: (e: any) => void, rec: IRecordingItem): (e: any) => void;
        startScan(foundFn?: IFoundFunc): Promise<void>;
        stopScan(): void;
        connect(device: IDevice, disconnectFn: () => void): Promise<void>;
        disconnect(): void;
        writeCharacteristic(serviceUIID: string, characteristicUUID: string, data: ArrayBufferView): Promise<void>;
        readCharacteristic(serviceUIID: string, characteristicUUID: string): Promise<ArrayBuffer>;
        enableNotification(serviceUIID: string, characteristicUUID: string, receive: (data: ArrayBuffer) => void): Promise<void>;
        disableNotification(serviceUIID: string, characteristicUUID: string): Promise<void>;
    }
    interface CallBackEvent extends IRecordingItem {
        resolve?: (e?: any) => void;
        reject?: (e: any) => void;
    }
    class ReplayDriver implements IDriver {
        private _realDriver;
        private _events;
        private _eventCallBackMethods;
        private _eventCallbacks;
        private _playing;
        private _eventIndex;
        private _startTime;
        private _checkQueueTimerId;
        private _performanceMonitor;
        protected getRelativeTime(): number;
        constructor(performanceMonitor: MonitorBase, realDriver: IDriver);
        get events(): IRecordingItem[];
        protected isCallBack(eventType: RecordingEventType): boolean;
        protected isSameEvent(event1: IRecordingItem, event2: IRecordingItem): boolean;
        protected runEvent(event: IRecordingItem, queuedEvent: CallBackEvent): void;
        protected runTimedEvent(event: IRecordingItem, queuedEvent: CallBackEvent): void;
        protected removeEvent(i: number): void;
        protected checkQueue(): void;
        protected checkAllEventsProcessd(): boolean;
        protected timeNextCheck(timeStamp?: number): void;
        protected addEvent(eventType: RecordingEventType, isMethod: boolean, resolve?: (e?: any) => void, reject?: (e: any) => void, serviceUIID?: string, characteristicUUID?: string): void;
        replay(events: IRecordingItem[]): void;
        get playing(): boolean;
        set playing(value: boolean);
        startScan(foundFn?: IFoundFunc): Promise<void>;
        stopScan(): void;
        connect(device: IDevice, disconnectFn: () => void): Promise<void>;
        disconnect(): void;
        writeCharacteristic(serviceUIID: string, characteristicUUID: string, data: ArrayBufferView): Promise<void>;
        readCharacteristic(serviceUIID: string, characteristicUUID: string): Promise<ArrayBuffer>;
        enableNotification(serviceUIID: string, characteristicUUID: string, receive: (data: ArrayBuffer) => void): Promise<void>;
        disableNotification(serviceUIID: string, characteristicUUID: string): Promise<void>;
    }
}
declare namespace bleCentral {
    function available(): boolean;
    class DriverBleCentral implements ergometer.ble.IDriver {
        private _scanServices;
        private _device;
        connect(device: ergometer.ble.IDevice, disconnectFn: () => void): Promise<void>;
        constructor(_scanServices: string[]);
        disconnect(): void;
        startScan(foundFn?: ergometer.ble.IFoundFunc, retry?: boolean): Promise<void>;
        stopScan(): Promise<void>;
        writeCharacteristic(serviceUIID: string, characteristicUUID: string, data: ArrayBufferView): Promise<void>;
        readCharacteristic(serviceUIID: string, characteristicUUID: string): Promise<ArrayBuffer>;
        enableNotification(serviceUIID: string, characteristicUUID: string, receive: (data: ArrayBuffer) => void): Promise<void>;
        disableNotification(serviceUIID: string, characteristicUUID: string): Promise<void>;
    }
}
declare namespace ergometer {
    interface RowingGeneralStatusEvent extends pubSub.ISubscription {
        (data: RowingGeneralStatus): void;
    }
    interface RowingAdditionalStatus1Event extends pubSub.ISubscription {
        (data: RowingAdditionalStatus1): void;
    }
    interface RowingAdditionalStatus2Event extends pubSub.ISubscription {
        (data: RowingAdditionalStatus2): void;
    }
    interface RowingStrokeDataEvent extends pubSub.ISubscription {
        (data: RowingStrokeData): void;
    }
    interface RowingAdditionalStrokeDataEvent extends pubSub.ISubscription {
        (data: RowingAdditionalStrokeData): void;
    }
    interface RowingSplitIntervalDataEvent extends pubSub.ISubscription {
        (data: RowingSplitIntervalData): void;
    }
    interface RowingAdditionalSplitIntervalDataEvent extends pubSub.ISubscription {
        (data: RowingAdditionalSplitIntervalData): void;
    }
    interface WorkoutSummaryDataEvent extends pubSub.ISubscription {
        (data: WorkoutSummaryData): void;
    }
    interface AdditionalWorkoutSummaryDataEvent extends pubSub.ISubscription {
        (data: AdditionalWorkoutSummaryData): void;
    }
    interface AdditionalWorkoutSummaryData2Event extends pubSub.ISubscription {
        (data: AdditionalWorkoutSummaryData2): void;
    }
    interface HeartRateBeltInformationEvent extends pubSub.ISubscription {
        (data: HeartRateBeltInformation): void;
    }
    interface DeviceInfo {
        connected: boolean;
        name: string;
        address: string;
        quality: number;
        serial?: string;
        hardwareRevision?: string;
        firmwareRevision?: string;
        manufacturer?: string;
    }
    /**
     *
     * Usage:
     *
     * Create this class to acess the performance data
     *   var performanceMonitor= new ergometer.PerformanceMonitor();
     *
     * after this connect to the events to get data
     *   performanceMonitor.rowingGeneralStatusEvent.sub(this,this.onRowingGeneralStatus);
     * On some android phones you can connect to a limited number of events. Use the multiplex property to overcome
     * this problem. When the multi plex mode is switched on the data send to the device can be a a bit different, see
     * the documentation in the properties You must set the multi plex property before connecting
     *   performanceMonitor.multiplex=true;
     *
     * to start the connection first start scanning for a device,
     * you should call when the cordova deviceready event is called (or later)
     *   performanceMonitor.startScan((device : ergometer.DeviceInfo) : boolean => {
     *      //return true when you want to connect to the device
     *       return device.name=='My device name';
     *   });
     *  to connect at at a later time
     *    performanceMonitor.connectToDevice('my device name');
     *  the devices which where found during the scan are collected in
     *    performanceMonitor.devices
     *  when you connect to a device the scan is stopped, when you want to stop the scan earlier you need to call
     *    performanceMonitor.stopScan
     *
     */
    class PerformanceMonitorBle extends PerformanceMonitorBase {
        private _driver;
        private _recordingDriver;
        private _replayDriver;
        private _rowingGeneralStatusEvent;
        private _rowingAdditionalStatus1Event;
        private _rowingAdditionalStatus2Event;
        private _rowingStrokeDataEvent;
        private _rowingAdditionalStrokeDataEvent;
        private _rowingSplitIntervalDataEvent;
        private _rowingAdditionalSplitIntervalDataEvent;
        private _workoutSummaryDataEvent;
        private _additionalWorkoutSummaryDataEvent;
        private _additionalWorkoutSummaryData2Event;
        private _heartRateBeltInformationEvent;
        private _deviceInfo;
        private _rowingGeneralStatus;
        private _rowingAdditionalStatus1;
        private _rowingAdditionalStatus2;
        private _rowingStrokeData;
        private _rowingAdditionalStrokeData;
        private _rowingSplitIntervalData;
        private _rowingAdditionalSplitIntervalData;
        private _workoutSummaryData;
        private _additionalWorkoutSummaryData;
        private _additionalWorkoutSummaryData2;
        private _heartRateBeltInformation;
        private _devices;
        private _multiplex;
        private _sampleRate;
        private _autoReConnect;
        private _generalStatusEventAttachedByPowerCurve;
        private _powerCurveSource;
        private _forceCurveCharacteristicFailed;
        private _forceCurveMultiplexLogged;
        private _forceCurve;
        private _forceCurveNotificationCount;
        private _forceCurveNotificationsReceived;
        private _forceCurveLastSequence;
        private _forceCurveLastTime;
        private _recording;
        protected get recordingDriver(): ble.RecordingDriver;
        set driver(value: ble.IDriver);
        get recording(): boolean;
        set recording(value: boolean);
        get replayDriver(): ble.ReplayDriver;
        get replaying(): boolean;
        replay(events: ble.IRecordingItem[]): void;
        set replaying(value: boolean);
        get recordingEvents(): ble.IRecordingItem[];
        set recordingEvents(value: ble.IRecordingItem[]);
        get driver(): ble.IDriver;
        /**
         * when the connection is lost re-connect
         * @returns {boolean}
         */
        get autoReConnect(): boolean;
        /**
         *
         * when the connection is lost re-connect
         * @param value
         */
        set autoReConnect(value: boolean);
        /**
         * On some android phones you can connect to a limited number of events. Use the multiplex property to overcome
         * this problem. When the multi plex mode is switched on the data send to the device can be a a bit different, see
         * the documentation in the properties You must set the multi plex property before connecting
         *
         * @returns {boolean}
         */
        get multiplex(): boolean;
        /**
         * On some android phones you can connect to a limited number of events. Use the multiplex property to overcome
         * this problem. When the multi plex mode is switched on the data send to the device can be a a bit different, see
         * the documentation in the properties You must set the multi plex property before connecting
         * @param value
         */
        set multiplex(value: boolean);
        /**
         * Where the force curve of the powerCurveEvent comes from:
         * - PowerCurveSource.ble (default): the PM5 sends the curve after every drive over its force curve data characteristic (0x003D).
         *   When the monitor does not have this characteristic (older firmware) or in multiplex mode, csafe is used.
         * - PowerCurveSource.csafe: after every drive the curve is asked with the csafe command getPowerCurve (the default before 1.8.2).
         * It can be changed at any time, also while connected.
         */
        get powerCurveSource(): PowerCurveSource;
        set powerCurveSource(value: PowerCurveSource);
        /**
         * The source the force curve really comes from: csafe when powerCurveSource is ble but the force curve
         * characteristic can not be used (multiplex mode, or the monitor does not have it).
         */
        get powerCurveSourceInUse(): PowerCurveSource;
        /**
         * an array of of performance monitor devices which where found during the scan.
         * the array is sorted by connection quality (best on top)
         *
         * @returns {DeviceInfo[]}
         */
        get devices(): DeviceInfo[];
        /**
         * The values of the last rowingGeneralStatus event
         *
         * @returns {RowingGeneralStatus}
         */
        get rowingGeneralStatus(): RowingGeneralStatus;
        /**
         * The values of the last rowingAdditionalStatus1 event
         * @returns {RowingAdditionalStatus1}
         */
        get rowingAdditionalStatus1(): RowingAdditionalStatus1;
        /**
         * The values of the last RowingAdditionalStatus2 event
         * @returns {RowingAdditionalStatus2}
         */
        get rowingAdditionalStatus2(): RowingAdditionalStatus2;
        /**
         *  The values of the last rowingStrokeData event
         * @returns {RowingStrokeData}
         */
        get rowingStrokeData(): RowingStrokeData;
        /**
         * The values of the last rowingAdditionalStrokeData event
         * @returns {RowingAdditionalStrokeData}
         */
        get rowingAdditionalStrokeData(): RowingAdditionalStrokeData;
        /**
         * The values of the last rowingSplitIntervalData event
         * @returns {RowingSplitIntervalData}
         */
        get rowingSplitIntervalData(): RowingSplitIntervalData;
        /**
         * The values of the last rowingAdditionalSplitIntervalData event
         * @returns {RowingAdditionalSplitIntervalData}
         */
        get rowingAdditionalSplitIntervalData(): RowingAdditionalSplitIntervalData;
        /**
         * The values of the last workoutSummaryData event
         * @returns {WorkoutSummaryData}
         */
        get workoutSummaryData(): WorkoutSummaryData;
        /**
         * The values of the last additionalWorkoutSummaryData event
         * @returns {AdditionalWorkoutSummaryData}
         */
        get additionalWorkoutSummaryData(): AdditionalWorkoutSummaryData;
        /**
         * The values of the last AdditionalWorkoutSummaryData2 event
         * @returns {AdditionalWorkoutSummaryData2}
         */
        get additionalWorkoutSummaryData2(): AdditionalWorkoutSummaryData2;
        /**
         * The values of the last heartRateBeltInformation event
         * @returns {HeartRateBeltInformation}
         */
        get heartRateBeltInformation(): HeartRateBeltInformation;
        /**
         * read rowingGeneralStatus data
         * connect to the using .sub(this,myFunction)
         * @returns {pubSub.Event<RowingGeneralStatusEvent>}
         */
        get rowingGeneralStatusEvent(): pubSub.Event<RowingGeneralStatusEvent>;
        /**
         * read rowingGeneralStatus1 data
         * connect to the using .sub(this,myFunction)
         * @returns {pubSub.Event<RowingAdditionalStatus1Event>}
         */
        get rowingAdditionalStatus1Event(): pubSub.Event<RowingAdditionalStatus1Event>;
        /**
         * read rowingAdditionalStatus2 data
         * connect to the using .sub(this,myFunction)
         * @returns {pubSub.Event<RowingAdditionalStatus2Event>}
         */
        get rowingAdditionalStatus2Event(): pubSub.Event<RowingAdditionalStatus2Event>;
        /**
         * read rowingStrokeData data
         * connect to the using .sub(this,myFunction)
         * @returns {pubSub.Event<RowingStrokeDataEvent>}
         */
        get rowingStrokeDataEvent(): pubSub.Event<RowingStrokeDataEvent>;
        /**
         * read rowingAdditionalStrokeData data
         * connect to the using .sub(this,myFunction)
         * @returns {pubSub.Event<RowingAdditionalStrokeDataEvent>}
         */
        get rowingAdditionalStrokeDataEvent(): pubSub.Event<RowingAdditionalStrokeDataEvent>;
        /**
         * read rowingSplitIntervalDat data
         * connect to the using .sub(this,myFunction)
         * @returns {pubSub.Event<RowingSplitIntervalDataEvent>}
         */
        get rowingSplitIntervalDataEvent(): pubSub.Event<RowingSplitIntervalDataEvent>;
        /**
         * read rowingAdditionalSplitIntervalData data
         * connect to the using .sub(this,myFunction)
         * @returns {pubSub.Event<RowingAdditionalSplitIntervalDataEvent>}
         */
        get rowingAdditionalSplitIntervalDataEvent(): pubSub.Event<RowingAdditionalSplitIntervalDataEvent>;
        /**
         * read workoutSummaryData data
         * connect to the using .sub(this,myFunction)
         * @returns {pubSub.Event<WorkoutSummaryDataEvent>}
         */
        get workoutSummaryDataEvent(): pubSub.Event<WorkoutSummaryDataEvent>;
        /**
         * read additionalWorkoutSummaryData data
         * connect to the using .sub(this,myFunction)
         * @returns {pubSub.Event<AdditionalWorkoutSummaryDataEvent>}
         */
        get additionalWorkoutSummaryDataEvent(): pubSub.Event<AdditionalWorkoutSummaryDataEvent>;
        /**
         * read additionalWorkoutSummaryData2 data
         * connect to the using .sub(this,myFunction)
         * @returns {pubSub.Event<AdditionalWorkoutSummaryData2Event>}
         */
        get additionalWorkoutSummaryData2Event(): pubSub.Event<AdditionalWorkoutSummaryData2Event>;
        /**
         * read heartRateBeltInformation data
         * connect to the using .sub(this,myFunction)
         * @returns {pubSub.Event<HeartRateBeltInformationEvent>}
         */
        get heartRateBeltInformationEvent(): pubSub.Event<HeartRateBeltInformationEvent>;
        /**
         * Get device information of the connected device.
         * @returns {DeviceInfo}
         */
        get deviceInfo(): DeviceInfo;
        /**
         * read the performance montitor sample rate. By default this is 500 ms
         * @returns {number}
         */
        get sampleRate(): SampleRate;
        /**
         * Change the performance monitor sample rate.
         * @param value
         */
        set sampleRate(value: SampleRate);
        /**
         * disconnect the current connected device
         */
        disconnect(): void;
        protected clearAllBuffers(): void;
        /**
         *
         */
        protected enableMultiplexNotification(): Promise<void>;
        /**
         *
         */
        protected disableMultiPlexNotification(): Promise<void>;
        private _registeredGuids;
        protected clearRegisterdGuids(): void;
        protected enableNotification(serviceUIID: string, characteristicUUID: string, receive: (data: ArrayBuffer) => void): Promise<void>;
        protected disableNotification(serviceUIID: string, characteristicUUID: string): Promise<void>;
        /**
         *
         */
        protected enableDisableNotification(): Promise<void>;
        protected onPowerCurveRowingGeneralStatus(data: RowingGeneralStatus): void;
        /**
         * true when the force curve is received with the force curve data characteristic instead of csafe
         */
        protected useForceCurveCharacteristic(): boolean;
        protected enableForceCurveNotification(): Promise<void>;
        /**
         * Receives the force curve data characteristic (0x003D). The PM sends one curve after the drive, split over
         * several notifications of at most 20 bytes:
         * byte 0: high nibble the number of notifications of the curve, low nibble the number of 16 bit words in this one
         * byte 1: sequence number
         * then the words, little endian
         */
        protected handleForceCurveData(data: DataView): void;
        currentDriverIsWebBlueTooth(): boolean;
        protected initDriver(): void;
        protected checkInitDriver(): void;
        /**
         *
         */
        protected initialize(): void;
        /**
         * When low level initialization complete, this function is called.
         */
        /**
         *
         * @param device
         */
        protected removeDevice(device: DeviceInfo): void;
        /**
         *
         * @param device
         */
        protected addDevice(device: DeviceInfo): void;
        /**
         *
         * @param name
         * @returns {DeviceInfo}
         */
        protected findDevice(name: string): DeviceInfo;
        /**
         *
         */
        stopScan(): void;
        /**
         * Scan for device use the deviceFound to connect .
         * @param deviceFound
         */
        startScan(deviceFound: (device: DeviceInfo) => boolean, errorFn?: ErrorHandler): Promise<void>;
        /**
         * connect to a specific device. This should be a PM5 device which is found by the startScan. You can
         * only call this function after startScan is called. Connection to a device will stop the scan.
         * @param deviceName
         */
        connectToDevice(deviceName: string): Promise<void>;
        /**
         * the promise is never fail
         * @param serviceUUID
         * @param UUID
         * @param readValue
         */
        protected readStringCharacteristic(serviceUUID: string, UUID: string): Promise<string>;
        /**
         * the promise will never fail
         * @param done
         */
        protected readSampleRate(): Promise<void>;
        /**
         *
         * @param done
         */
        protected readPheripheralInfo(): Promise<void>;
        /**
         *
         * @param data
         */
        protected handleRowingGeneralStatus(data: DataView): void;
        protected calcPace(lowByte: any, highByte: number): number;
        /**
         *
         * @param data
         */
        protected handleRowingAdditionalStatus1(data: DataView): void;
        /**
         *
         * @param data
         */
        protected handleRowingAdditionalStatus2(data: DataView): void;
        /**
         *
         * @param data
         */
        protected handleRowingStrokeData(data: DataView): void;
        /**
         *
         * @param data
         */
        protected handleRowingAdditionalStrokeData(data: DataView): void;
        /**
         *
         * @param data
         */
        protected handleRowingSplitIntervalData(data: DataView): void;
        /**
         *
         * @param data
         */
        protected handleRowingAdditionalSplitIntervalData(data: DataView): void;
        /**
         *
         * @param data
         */
        protected handleWorkoutSummaryData(data: DataView): void;
        /**
         *
         * @param data
         */
        protected handleAdditionalWorkoutSummaryData(data: DataView): void;
        /**
         *
         * @param data
         */
        protected handleAdditionalWorkoutSummaryData2(data: DataView): void;
        /**
         *
         * @param data
         */
        protected handleHeartRateBeltInformation(data: DataView): void;
        handleCSafeNotifications(): Promise<void>;
        /**
         *
         * @param data
         */
        protected handleDataCallbackMulti(data: ArrayBuffer): void;
        /**
         *
         * @param data
         * @param func
         */
        protected handleDataCallback(data: ArrayBuffer, func: (data: DataView) => void): void;
        protected driver_write(data: ArrayBufferView): Promise<void>;
        protected getPacketSize(): number;
    }
    interface HeartRateDeviceInfo {
        connected: boolean;
        name: string;
        address: string;
        quality: number;
    }
    interface HeartRateData {
        heartRate?: number;
        rrIntervals?: number[];
        energyExpended?: number;
        contactDetected?: boolean;
    }
    interface HeartRateDataEvent extends pubSub.ISubscription {
        (data: HeartRateData): void;
    }
    class HeartRateMonitorBle extends MonitorBase {
        private _driver;
        private _deviceInfo;
        private _devices;
        private _heartRateDataEvent;
        get driver(): ble.IDriver;
        get heartRateDataEvent(): pubSub.Event<HeartRateDataEvent>;
        protected initialize(): void;
        private checkInitDriver;
        private initDriver;
        disconnect(): void;
        get deviceInfo(): HeartRateDeviceInfo;
        private _registeredGuids;
        currentDriverIsWebBlueTooth(): boolean;
        /**
             *
             * @param device
             */
        protected removeDevice(device: DeviceInfo): void;
        /**
         *
         * @param device
         */
        protected addDevice(device: DeviceInfo): void;
        /**
         *
         * @param name
         * @returns {DeviceInfo}
         */
        protected findDevice(name: string): DeviceInfo;
        /**
         *
         */
        stopScan(): void;
        /**
         * Scan for device use the deviceFound to connect .
         * @param deviceFound
         */
        startScan(deviceFound: (device: HeartRateDeviceInfo) => boolean, errorFn?: ErrorHandler): Promise<void>;
        /**
         * connect to a specific device. This should be a PM5 device which is found by the startScan. You can
         * only call this function after startScan is called. Connection to a device will stop the scan.
         * @param deviceName
         */
        connectToDevice(deviceName: string): Promise<void>;
        protected deviceConnected(): void;
        protected handleDataHeartRate(data: ArrayBuffer): void;
    }
}
