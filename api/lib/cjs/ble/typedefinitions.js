"use strict";
/**
 * Created by tijmen on 16-01-16.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.PM_Multiplexed_Info_Type_ID = exports.PM_Heart_Rate_Belt_Info_BLE_Payload = exports.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload = exports.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload = exports.PM_Extra_Workout_Summary_Data_BLE_Payload = exports.PM_Mux_Workout_Summary_Data_BLE_Payload = exports.PM_Workout_Summary_Data_BLE_Payload = exports.PM_Extra_Split_Interval_Data_BLE_Payload = exports.PM_Split_Interval_Data_BLE_Payload = exports.PM_Mux_Extra_Stroke_Data_BLE_Payload = exports.PM_Extra_Stroke_Data_BLE_Payload = exports.PM_Mux_Stroke_Data_BLE_Payload = exports.PM_Stroke_Data_BLE_Payload = exports.PM_Mux_Extra_Status2_BLE_Payload = exports.PM_Extra_Status2_BLE_Payload = exports.PM_Mux_Extra_Status1_BLE_Payload = exports.PM_Extra_Status1_BLE_Payload = exports.PM_Rowing_Status_BLE_Payload = exports.PACKET_SIZE = exports.NOTIFICATION_DESCRIPTOR = exports.MULTIPLEXED_INFO_CHARACTERISIC = exports.FORCE_CURVE_DATA_CHARACTERISIC = exports.HEART_RATE_BELT_INFO_CHARACTERISIC = exports.EXTRA_ROWING_SUMMARY_CHARACTERISIC = exports.ROWING_SUMMARY_CHARACTERISIC = exports.EXTRA_SPLIT_INTERVAL_DATA_CHARACTERISIC = exports.SPLIT_INTERVAL_DATA_CHARACTERISIC = exports.EXTRA_STROKE_DATA_CHARACTERISIC = exports.STROKE_DATA_CHARACTERISIC = exports.ROWING_STATUS_SAMPLE_RATE_CHARACTERISIC = exports.EXTRA_STATUS2_CHARACTERISIC = exports.EXTRA_STATUS1_CHARACTERISIC = exports.ROWING_STATUS_CHARACTERISIC = exports.RECEIVE_FROM_PM_CHARACTERISIC = exports.TRANSMIT_TO_PM_CHARACTERISIC = exports.MACHINETYPE_CHARACTERISIC = exports.MANUFNAME_CHARACTERISIC = exports.FWREVISION_CHARACTERISIC = exports.HWREVISION_CHARACTERISIC = exports.SERIALNUMBER_CHARACTERISTIC = exports.MODELNUMBER_CHARACTERISIC = exports.PMROWING_SERVICE = exports.PMCONTROL_SERVICE = exports.PMDEVICE_INFO_SERVICE = exports.HEART_RATE_MEASUREMENT = exports.HEART_RATE_DEVICE_SERVICE = exports.PMDEVICE = void 0;
/** @internal */
exports.PMDEVICE = "ce060000-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.HEART_RATE_DEVICE_SERVICE = "0000180d-0000-1000-8000-00805f9b34fb"; // "heart_rate";
/** @internal */
exports.HEART_RATE_MEASUREMENT = "00002a37-0000-1000-8000-00805f9b34fb";
// Service UUIDs
/** @internal */
exports.PMDEVICE_INFO_SERVICE = "ce060010-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.PMCONTROL_SERVICE = "ce060020-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.PMROWING_SERVICE = "ce060030-43e5-11e4-916c-0800200c9a66";
// Characteristic UUIDs for PM device info service
/** @internal */
exports.MODELNUMBER_CHARACTERISIC = "ce060011-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.SERIALNUMBER_CHARACTERISTIC = "ce060012-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.HWREVISION_CHARACTERISIC = "ce060013-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.FWREVISION_CHARACTERISIC = "ce060014-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.MANUFNAME_CHARACTERISIC = "ce060015-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.MACHINETYPE_CHARACTERISIC = "ce060016-43e5-11e4-916c-0800200c9a66";
// Characteristic UUIDs for PM control service
/** @internal */
exports.TRANSMIT_TO_PM_CHARACTERISIC = "ce060021-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.RECEIVE_FROM_PM_CHARACTERISIC = "ce060022-43e5-11e4-916c-0800200c9a66";
// Characteristic UUIDs for rowing service
/** @internal */
exports.ROWING_STATUS_CHARACTERISIC = "ce060031-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.EXTRA_STATUS1_CHARACTERISIC = "ce060032-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.EXTRA_STATUS2_CHARACTERISIC = "ce060033-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.ROWING_STATUS_SAMPLE_RATE_CHARACTERISIC = "ce060034-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.STROKE_DATA_CHARACTERISIC = "ce060035-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.EXTRA_STROKE_DATA_CHARACTERISIC = "ce060036-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.SPLIT_INTERVAL_DATA_CHARACTERISIC = "ce060037-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.EXTRA_SPLIT_INTERVAL_DATA_CHARACTERISIC = "ce060038-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.ROWING_SUMMARY_CHARACTERISIC = "ce060039-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.EXTRA_ROWING_SUMMARY_CHARACTERISIC = "ce06003a-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.HEART_RATE_BELT_INFO_CHARACTERISIC = "ce06003b-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.FORCE_CURVE_DATA_CHARACTERISIC = "ce06003d-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.MULTIPLEXED_INFO_CHARACTERISIC = "ce060080-43e5-11e4-916c-0800200c9a66";
/** @internal */
exports.NOTIFICATION_DESCRIPTOR = "00002902-0000-1000-8000-00805f9b34fb";
/** @internal */
exports.PACKET_SIZE = 20;
// C2 Rowing Service - General Status Characteristic
// BLE payload definitions
/** @internal */
var PM_Rowing_Status_BLE_Payload;
(function (PM_Rowing_Status_BLE_Payload) {
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["ELAPSED_TIME_LO"] = 0] = "ELAPSED_TIME_LO";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["ELAPSED_TIME_MID"] = 1] = "ELAPSED_TIME_MID";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["ELAPSED_TIME_HI"] = 2] = "ELAPSED_TIME_HI";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["DISTANCE_LO"] = 3] = "DISTANCE_LO";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["DISTANCE_MID"] = 4] = "DISTANCE_MID";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["DISTANCE_HI"] = 5] = "DISTANCE_HI";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["WORKOUT_TYPE"] = 6] = "WORKOUT_TYPE";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["INTERVAL_TYPE"] = 7] = "INTERVAL_TYPE";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["WORKOUT_STATE"] = 8] = "WORKOUT_STATE";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["ROWING_STATE"] = 9] = "ROWING_STATE";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["STROKE_STATE"] = 10] = "STROKE_STATE";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["TOTAL_WORK_DISTANCE_LO"] = 11] = "TOTAL_WORK_DISTANCE_LO";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["TOTAL_WORK_DISTANCE_MID"] = 12] = "TOTAL_WORK_DISTANCE_MID";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["TOTAL_WORK_DISTANCE_HI"] = 13] = "TOTAL_WORK_DISTANCE_HI";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["WORKOUT_DURATION_LO"] = 14] = "WORKOUT_DURATION_LO";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["WORKOUT_DURATION_MID"] = 15] = "WORKOUT_DURATION_MID";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["WORKOUT_DURATION_HI"] = 16] = "WORKOUT_DURATION_HI";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["WORKOUT_DURATION_TYPE"] = 17] = "WORKOUT_DURATION_TYPE";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["DRAG_FACTOR"] = 18] = "DRAG_FACTOR";
    PM_Rowing_Status_BLE_Payload[PM_Rowing_Status_BLE_Payload["BLE_PAYLOAD_SIZE"] = 19] = "BLE_PAYLOAD_SIZE";
})(PM_Rowing_Status_BLE_Payload || (exports.PM_Rowing_Status_BLE_Payload = PM_Rowing_Status_BLE_Payload = {}));
// C2 Rowing Service - Additional Status 1 Characteristic
// BLE payload definitions
/** @internal */
var PM_Extra_Status1_BLE_Payload;
(function (PM_Extra_Status1_BLE_Payload) {
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["ELAPSED_TIME_LO"] = 0] = "ELAPSED_TIME_LO";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["ELAPSED_TIME_MID"] = 1] = "ELAPSED_TIME_MID";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["ELAPSED_TIME_HI"] = 2] = "ELAPSED_TIME_HI";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["SPEED_LO"] = 3] = "SPEED_LO";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["SPEED_HI"] = 4] = "SPEED_HI";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["STROKE_RATE"] = 5] = "STROKE_RATE";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["HEARTRATE"] = 6] = "HEARTRATE";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["CURRENT_PACE_LO"] = 7] = "CURRENT_PACE_LO";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["CURRENT_PACE_HI"] = 8] = "CURRENT_PACE_HI";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["AVG_PACE_LO"] = 9] = "AVG_PACE_LO";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["AVG_PACE_HI"] = 10] = "AVG_PACE_HI";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["REST_DISTANCE_LO"] = 11] = "REST_DISTANCE_LO";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["REST_DISTANCE_HI"] = 12] = "REST_DISTANCE_HI";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["REST_TIME_LO"] = 13] = "REST_TIME_LO";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["REST_TIME_MID"] = 14] = "REST_TIME_MID";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["REST_TIME_HI"] = 15] = "REST_TIME_HI";
    /** erg machine type, not sent by older firmware */
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["ERG_MACHINE_TYPE"] = 16] = "ERG_MACHINE_TYPE";
    PM_Extra_Status1_BLE_Payload[PM_Extra_Status1_BLE_Payload["BLE_PAYLOAD_SIZE"] = 17] = "BLE_PAYLOAD_SIZE";
})(PM_Extra_Status1_BLE_Payload || (exports.PM_Extra_Status1_BLE_Payload = PM_Extra_Status1_BLE_Payload = {}));
/** @internal */
var PM_Mux_Extra_Status1_BLE_Payload;
(function (PM_Mux_Extra_Status1_BLE_Payload) {
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["ELAPSED_TIME_LO"] = 0] = "ELAPSED_TIME_LO";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["ELAPSED_TIME_MID"] = 1] = "ELAPSED_TIME_MID";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["ELAPSED_TIME_HI"] = 2] = "ELAPSED_TIME_HI";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["SPEED_LO"] = 3] = "SPEED_LO";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["SPEED_HI"] = 4] = "SPEED_HI";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["STROKE_RATE"] = 5] = "STROKE_RATE";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["HEARTRATE"] = 6] = "HEARTRATE";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["CURRENT_PACE_LO"] = 7] = "CURRENT_PACE_LO";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["CURRENT_PACE_HI"] = 8] = "CURRENT_PACE_HI";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["AVG_PACE_LO"] = 9] = "AVG_PACE_LO";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["AVG_PACE_HI"] = 10] = "AVG_PACE_HI";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["REST_DISTANCE_LO"] = 11] = "REST_DISTANCE_LO";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["REST_DISTANCE_HI"] = 12] = "REST_DISTANCE_HI";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["REST_TIME_LO"] = 13] = "REST_TIME_LO";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["REST_TIME_MID"] = 14] = "REST_TIME_MID";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["REST_TIME_HI"] = 15] = "REST_TIME_HI";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["AVG_POWER_LO"] = 16] = "AVG_POWER_LO";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["AVG_POWER_HI"] = 17] = "AVG_POWER_HI";
    /** erg machine type, not sent by older firmware */
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["ERG_MACHINE_TYPE"] = 18] = "ERG_MACHINE_TYPE";
    PM_Mux_Extra_Status1_BLE_Payload[PM_Mux_Extra_Status1_BLE_Payload["BLE_PAYLOAD_SIZE"] = 19] = "BLE_PAYLOAD_SIZE";
})(PM_Mux_Extra_Status1_BLE_Payload || (exports.PM_Mux_Extra_Status1_BLE_Payload = PM_Mux_Extra_Status1_BLE_Payload = {}));
// C2 Rowing Service - Additional Status 2 Characteristic
// BLE payload definitions
/** @internal */
var PM_Extra_Status2_BLE_Payload;
(function (PM_Extra_Status2_BLE_Payload) {
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["ELAPSED_TIME_LO"] = 0] = "ELAPSED_TIME_LO";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["ELAPSED_TIME_MID"] = 1] = "ELAPSED_TIME_MID";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["ELAPSED_TIME_HI"] = 2] = "ELAPSED_TIME_HI";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["INTERVAL_COUNT"] = 3] = "INTERVAL_COUNT";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["AVG_POWER_LO"] = 4] = "AVG_POWER_LO";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["AVG_POWER_HI"] = 5] = "AVG_POWER_HI";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["TOTAL_CALORIES_LO"] = 6] = "TOTAL_CALORIES_LO";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["TOTAL_CALORIES_HI"] = 7] = "TOTAL_CALORIES_HI";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["SPLIT_INTERVAL_AVG_PACE_LO"] = 8] = "SPLIT_INTERVAL_AVG_PACE_LO";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["SPLIT_INTERVAL_AVG_PACE_HI"] = 9] = "SPLIT_INTERVAL_AVG_PACE_HI";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["SPLIT_INTERVAL_AVG_POWER_LO"] = 10] = "SPLIT_INTERVAL_AVG_POWER_LO";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["SPLIT_INTERVAL_AVG_POWER_HI"] = 11] = "SPLIT_INTERVAL_AVG_POWER_HI";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["SPLIT_INTERVAL_AVG_CALORIES_LO"] = 12] = "SPLIT_INTERVAL_AVG_CALORIES_LO";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["SPLIT_INTERVAL_AVG_CALORIES_HI"] = 13] = "SPLIT_INTERVAL_AVG_CALORIES_HI";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["LAST_SPLIT_TIME_LO"] = 14] = "LAST_SPLIT_TIME_LO";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["LAST_SPLIT_TIME_MID"] = 15] = "LAST_SPLIT_TIME_MID";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["LAST_SPLIT_TIME_HI"] = 16] = "LAST_SPLIT_TIME_HI";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["LAST_SPLIT_DISTANCE_LO"] = 17] = "LAST_SPLIT_DISTANCE_LO";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["LAST_SPLIT_DISTANCE_MID"] = 18] = "LAST_SPLIT_DISTANCE_MID";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["LAST_SPLIT_DISTANCE_HI"] = 19] = "LAST_SPLIT_DISTANCE_HI";
    PM_Extra_Status2_BLE_Payload[PM_Extra_Status2_BLE_Payload["BLE_PAYLOAD_SIZE"] = 20] = "BLE_PAYLOAD_SIZE";
})(PM_Extra_Status2_BLE_Payload || (exports.PM_Extra_Status2_BLE_Payload = PM_Extra_Status2_BLE_Payload = {}));
/** @internal */
var PM_Mux_Extra_Status2_BLE_Payload;
(function (PM_Mux_Extra_Status2_BLE_Payload) {
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["ELAPSED_TIME_LO"] = 0] = "ELAPSED_TIME_LO";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["ELAPSED_TIME_MID"] = 1] = "ELAPSED_TIME_MID";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["ELAPSED_TIME_HI"] = 2] = "ELAPSED_TIME_HI";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["INTERVAL_COUNT"] = 3] = "INTERVAL_COUNT";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["TOTAL_CALORIES_LO"] = 4] = "TOTAL_CALORIES_LO";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["TOTAL_CALORIES_HI"] = 5] = "TOTAL_CALORIES_HI";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["SPLIT_INTERVAL_AVG_PACE_LO"] = 6] = "SPLIT_INTERVAL_AVG_PACE_LO";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["SPLIT_INTERVAL_AVG_PACE_HI"] = 7] = "SPLIT_INTERVAL_AVG_PACE_HI";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["SPLIT_INTERVAL_AVG_POWER_LO"] = 8] = "SPLIT_INTERVAL_AVG_POWER_LO";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["SPLIT_INTERVAL_AVG_POWER_HI"] = 9] = "SPLIT_INTERVAL_AVG_POWER_HI";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["SPLIT_INTERVAL_AVG_CALORIES_LO"] = 10] = "SPLIT_INTERVAL_AVG_CALORIES_LO";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["SPLIT_INTERVAL_AVG_CALORIES_HI"] = 11] = "SPLIT_INTERVAL_AVG_CALORIES_HI";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["LAST_SPLIT_TIME_LO"] = 12] = "LAST_SPLIT_TIME_LO";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["LAST_SPLIT_TIME_MID"] = 13] = "LAST_SPLIT_TIME_MID";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["LAST_SPLIT_TIME_HI"] = 14] = "LAST_SPLIT_TIME_HI";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["LAST_SPLIT_DISTANCE_LO"] = 15] = "LAST_SPLIT_DISTANCE_LO";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["LAST_SPLIT_DISTANCE_MID"] = 16] = "LAST_SPLIT_DISTANCE_MID";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["LAST_SPLIT_DISTANCE_HI"] = 17] = "LAST_SPLIT_DISTANCE_HI";
    PM_Mux_Extra_Status2_BLE_Payload[PM_Mux_Extra_Status2_BLE_Payload["BLE_PAYLOAD_SIZE"] = 18] = "BLE_PAYLOAD_SIZE";
})(PM_Mux_Extra_Status2_BLE_Payload || (exports.PM_Mux_Extra_Status2_BLE_Payload = PM_Mux_Extra_Status2_BLE_Payload = {}));
// C2 Rowing Service - Stroke Data Characteristic
// BLE payload definitions
/** @internal */
var PM_Stroke_Data_BLE_Payload;
(function (PM_Stroke_Data_BLE_Payload) {
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["ELAPSED_TIME_LO"] = 0] = "ELAPSED_TIME_LO";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["ELAPSED_TIME_MID"] = 1] = "ELAPSED_TIME_MID";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["ELAPSED_TIME_HI"] = 2] = "ELAPSED_TIME_HI";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["DISTANCE_LO"] = 3] = "DISTANCE_LO";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["DISTANCE_MID"] = 4] = "DISTANCE_MID";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["DISTANCE_HI"] = 5] = "DISTANCE_HI";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["DRIVE_LENGTH"] = 6] = "DRIVE_LENGTH";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["DRIVE_TIME"] = 7] = "DRIVE_TIME";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["STROKE_RECOVERY_TIME_LO"] = 8] = "STROKE_RECOVERY_TIME_LO";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["STROKE_RECOVERY_TIME_HI"] = 9] = "STROKE_RECOVERY_TIME_HI";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["STROKE_DISTANCE_LO"] = 10] = "STROKE_DISTANCE_LO";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["STROKE_DISTANCE_HI"] = 11] = "STROKE_DISTANCE_HI";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["PEAK_DRIVE_FORCE_LO"] = 12] = "PEAK_DRIVE_FORCE_LO";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["PEAK_DRIVE_FORCE_HI"] = 13] = "PEAK_DRIVE_FORCE_HI";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["AVG_DRIVE_FORCE_LO"] = 14] = "AVG_DRIVE_FORCE_LO";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["AVG_DRIVE_FORCE_HI"] = 15] = "AVG_DRIVE_FORCE_HI";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["WORK_PER_STROKE_LO"] = 16] = "WORK_PER_STROKE_LO";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["WORK_PER_STROKE_HI"] = 17] = "WORK_PER_STROKE_HI";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["STROKE_COUNT_LO"] = 18] = "STROKE_COUNT_LO";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["STROKE_COUNT_HI"] = 19] = "STROKE_COUNT_HI";
    PM_Stroke_Data_BLE_Payload[PM_Stroke_Data_BLE_Payload["BLE_PAYLOAD_SIZE"] = 20] = "BLE_PAYLOAD_SIZE";
})(PM_Stroke_Data_BLE_Payload || (exports.PM_Stroke_Data_BLE_Payload = PM_Stroke_Data_BLE_Payload = {}));
/** @internal */
var PM_Mux_Stroke_Data_BLE_Payload;
(function (PM_Mux_Stroke_Data_BLE_Payload) {
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["ELAPSED_TIME_LO"] = 0] = "ELAPSED_TIME_LO";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["ELAPSED_TIME_MID"] = 1] = "ELAPSED_TIME_MID";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["ELAPSED_TIME_HI"] = 2] = "ELAPSED_TIME_HI";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["DISTANCE_LO"] = 3] = "DISTANCE_LO";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["DISTANCE_MID"] = 4] = "DISTANCE_MID";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["DISTANCE_HI"] = 5] = "DISTANCE_HI";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["DRIVE_LENGTH"] = 6] = "DRIVE_LENGTH";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["DRIVE_TIME"] = 7] = "DRIVE_TIME";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["STROKE_RECOVERY_TIME_LO"] = 8] = "STROKE_RECOVERY_TIME_LO";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["STROKE_RECOVERY_TIME_HI"] = 9] = "STROKE_RECOVERY_TIME_HI";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["STROKE_DISTANCE_LO"] = 10] = "STROKE_DISTANCE_LO";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["STROKE_DISTANCE_HI"] = 11] = "STROKE_DISTANCE_HI";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["PEAK_DRIVE_FORCE_LO"] = 12] = "PEAK_DRIVE_FORCE_LO";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["PEAK_DRIVE_FORCE_HI"] = 13] = "PEAK_DRIVE_FORCE_HI";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["AVG_DRIVE_FORCE_LO"] = 14] = "AVG_DRIVE_FORCE_LO";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["AVG_DRIVE_FORCE_HI"] = 15] = "AVG_DRIVE_FORCE_HI";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["STROKE_COUNT_LO"] = 16] = "STROKE_COUNT_LO";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["STROKE_COUNT_HI"] = 17] = "STROKE_COUNT_HI";
    PM_Mux_Stroke_Data_BLE_Payload[PM_Mux_Stroke_Data_BLE_Payload["BLE_PAYLOAD_SIZE"] = 18] = "BLE_PAYLOAD_SIZE";
})(PM_Mux_Stroke_Data_BLE_Payload || (exports.PM_Mux_Stroke_Data_BLE_Payload = PM_Mux_Stroke_Data_BLE_Payload = {}));
// C2 Rowing Service - Extra Stroke Data Characteristic
// BLE payload definitions
/** @internal */
var PM_Extra_Stroke_Data_BLE_Payload;
(function (PM_Extra_Stroke_Data_BLE_Payload) {
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["ELAPSED_TIME_LO"] = 0] = "ELAPSED_TIME_LO";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["ELAPSED_TIME_MID"] = 1] = "ELAPSED_TIME_MID";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["ELAPSED_TIME_HI"] = 2] = "ELAPSED_TIME_HI";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["STROKE_POWER_LO"] = 3] = "STROKE_POWER_LO";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["STROKE_POWER_HI"] = 4] = "STROKE_POWER_HI";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["STROKE_CALORIES_LO"] = 5] = "STROKE_CALORIES_LO";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["STROKE_CALORIES_HI"] = 6] = "STROKE_CALORIES_HI";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["STROKE_COUNT_LO"] = 7] = "STROKE_COUNT_LO";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["STROKE_COUNT_HI"] = 8] = "STROKE_COUNT_HI";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["PROJ_WORK_TIME_LO"] = 9] = "PROJ_WORK_TIME_LO";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["PROJ_WORK_TIME_MID"] = 10] = "PROJ_WORK_TIME_MID";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["PROJ_WORK_TIME_HI"] = 11] = "PROJ_WORK_TIME_HI";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["PROJ_WORK_DIST_LO"] = 12] = "PROJ_WORK_DIST_LO";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["PROJ_WORK_DIST_MID"] = 13] = "PROJ_WORK_DIST_MID";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["PROJ_WORK_DIST_HI"] = 14] = "PROJ_WORK_DIST_HI";
    PM_Extra_Stroke_Data_BLE_Payload[PM_Extra_Stroke_Data_BLE_Payload["BLE_PAYLOAD_SIZE"] = 15] = "BLE_PAYLOAD_SIZE";
})(PM_Extra_Stroke_Data_BLE_Payload || (exports.PM_Extra_Stroke_Data_BLE_Payload = PM_Extra_Stroke_Data_BLE_Payload = {}));
;
/** @internal */
var PM_Mux_Extra_Stroke_Data_BLE_Payload;
(function (PM_Mux_Extra_Stroke_Data_BLE_Payload) {
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["ELAPSED_TIME_LO"] = 0] = "ELAPSED_TIME_LO";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["ELAPSED_TIME_MID"] = 1] = "ELAPSED_TIME_MID";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["ELAPSED_TIME_HI"] = 2] = "ELAPSED_TIME_HI";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["STROKE_POWER_LO"] = 3] = "STROKE_POWER_LO";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["STROKE_POWER_HI"] = 4] = "STROKE_POWER_HI";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["STROKE_CALORIES_LO"] = 5] = "STROKE_CALORIES_LO";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["STROKE_CALORIES_HI"] = 6] = "STROKE_CALORIES_HI";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["STROKE_COUNT_LO"] = 7] = "STROKE_COUNT_LO";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["STROKE_COUNT_HI"] = 8] = "STROKE_COUNT_HI";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["PROJ_WORK_TIME_LO"] = 9] = "PROJ_WORK_TIME_LO";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["PROJ_WORK_TIME_MID"] = 10] = "PROJ_WORK_TIME_MID";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["PROJ_WORK_TIME_HI"] = 11] = "PROJ_WORK_TIME_HI";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["PROJ_WORK_DIST_LO"] = 12] = "PROJ_WORK_DIST_LO";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["PROJ_WORK_DIST_MID"] = 13] = "PROJ_WORK_DIST_MID";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["PROJ_WORK_DIST_HI"] = 14] = "PROJ_WORK_DIST_HI";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["WORK_PER_STROKE_LO"] = 15] = "WORK_PER_STROKE_LO";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["WORK_PER_STROKE_HI"] = 16] = "WORK_PER_STROKE_HI";
    PM_Mux_Extra_Stroke_Data_BLE_Payload[PM_Mux_Extra_Stroke_Data_BLE_Payload["BLE_PAYLOAD_SIZE"] = 17] = "BLE_PAYLOAD_SIZE";
})(PM_Mux_Extra_Stroke_Data_BLE_Payload || (exports.PM_Mux_Extra_Stroke_Data_BLE_Payload = PM_Mux_Extra_Stroke_Data_BLE_Payload = {}));
// C2 Rowing Service - Split/Interval Data Characteristic
// BLE payload definitions
/** @internal */
var PM_Split_Interval_Data_BLE_Payload;
(function (PM_Split_Interval_Data_BLE_Payload) {
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["ELAPSED_TIME_LO"] = 0] = "ELAPSED_TIME_LO";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["ELAPSED_TIME_MID"] = 1] = "ELAPSED_TIME_MID";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["ELAPSED_TIME_HI"] = 2] = "ELAPSED_TIME_HI";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["DISTANCE_LO"] = 3] = "DISTANCE_LO";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["DISTANCE_MID"] = 4] = "DISTANCE_MID";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["DISTANCE_HI"] = 5] = "DISTANCE_HI";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["SPLIT_TIME_LO"] = 6] = "SPLIT_TIME_LO";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["SPLIT_TIME_MID"] = 7] = "SPLIT_TIME_MID";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["SPLIT_TIME_HI"] = 8] = "SPLIT_TIME_HI";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["SPLIT_DISTANCE_LO"] = 9] = "SPLIT_DISTANCE_LO";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["SPLIT_DISTANCE_MID"] = 10] = "SPLIT_DISTANCE_MID";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["SPLIT_DISTANCE_HI"] = 11] = "SPLIT_DISTANCE_HI";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["REST_TIME_LO"] = 12] = "REST_TIME_LO";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["REST_TIME_HI"] = 13] = "REST_TIME_HI";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["REST_DISTANCE_LO"] = 14] = "REST_DISTANCE_LO";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["REST_DISTANCE_HI"] = 15] = "REST_DISTANCE_HI";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["TYPE"] = 16] = "TYPE";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["INT_NUMBER"] = 17] = "INT_NUMBER";
    PM_Split_Interval_Data_BLE_Payload[PM_Split_Interval_Data_BLE_Payload["BLE_PAYLOAD_SIZE"] = 18] = "BLE_PAYLOAD_SIZE";
})(PM_Split_Interval_Data_BLE_Payload || (exports.PM_Split_Interval_Data_BLE_Payload = PM_Split_Interval_Data_BLE_Payload = {}));
// C2 Rowing Service - Extra Split/Interval Data Characteristic
// BLE payload definitions
/** @internal */
var PM_Extra_Split_Interval_Data_BLE_Payload;
(function (PM_Extra_Split_Interval_Data_BLE_Payload) {
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["ELAPSED_TIME_LO"] = 0] = "ELAPSED_TIME_LO";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["ELAPSED_TIME_MID"] = 1] = "ELAPSED_TIME_MID";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["ELAPSED_TIME_HI"] = 2] = "ELAPSED_TIME_HI";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["STROKE_RATE"] = 3] = "STROKE_RATE";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["WORK_HR"] = 4] = "WORK_HR";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["REST_HR"] = 5] = "REST_HR";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["AVG_PACE_LO"] = 6] = "AVG_PACE_LO";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["AVG_PACE_HI"] = 7] = "AVG_PACE_HI";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["CALORIES_LO"] = 8] = "CALORIES_LO";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["CALORIES_HI"] = 9] = "CALORIES_HI";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["AVG_CALORIES_LO"] = 10] = "AVG_CALORIES_LO";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["AVG_CALORIES_HI"] = 11] = "AVG_CALORIES_HI";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["SPEED_LO"] = 12] = "SPEED_LO";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["SPEED_HI"] = 13] = "SPEED_HI";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["POWER_LO"] = 14] = "POWER_LO";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["POWER_HI"] = 15] = "POWER_HI";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["AVG_DRAG_FACTOR"] = 16] = "AVG_DRAG_FACTOR";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["INT_NUMBER"] = 17] = "INT_NUMBER";
    /** erg machine type, not sent by older firmware */
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["ERG_MACHINE_TYPE"] = 18] = "ERG_MACHINE_TYPE";
    PM_Extra_Split_Interval_Data_BLE_Payload[PM_Extra_Split_Interval_Data_BLE_Payload["BLE_PAYLOAD_SIZE"] = 19] = "BLE_PAYLOAD_SIZE";
})(PM_Extra_Split_Interval_Data_BLE_Payload || (exports.PM_Extra_Split_Interval_Data_BLE_Payload = PM_Extra_Split_Interval_Data_BLE_Payload = {}));
// C2 Rowing Service - Workout Summary Data Characteristic
// BLE payload definitions
/** @internal */
var PM_Workout_Summary_Data_BLE_Payload;
(function (PM_Workout_Summary_Data_BLE_Payload) {
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["LOG_DATE_LO"] = 0] = "LOG_DATE_LO";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["LOG_DATE_HI"] = 1] = "LOG_DATE_HI";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["LOG_TIME_LO"] = 2] = "LOG_TIME_LO";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["LOG_TIME_HI"] = 3] = "LOG_TIME_HI";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["ELAPSED_TIME_LO"] = 4] = "ELAPSED_TIME_LO";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["ELAPSED_TIME_MID"] = 5] = "ELAPSED_TIME_MID";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["ELAPSED_TIME_HI"] = 6] = "ELAPSED_TIME_HI";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["DISTANCE_LO"] = 7] = "DISTANCE_LO";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["DISTANCE_MID"] = 8] = "DISTANCE_MID";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["DISTANCE_HI"] = 9] = "DISTANCE_HI";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["AVG_SPM"] = 10] = "AVG_SPM";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["END_HR"] = 11] = "END_HR";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["AVG_HR"] = 12] = "AVG_HR";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["MIN_HR"] = 13] = "MIN_HR";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["MAX_HR"] = 14] = "MAX_HR";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["AVG_DRAG_FACTOR"] = 15] = "AVG_DRAG_FACTOR";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["RECOVERY_HR"] = 16] = "RECOVERY_HR";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["WORKOUT_TYPE"] = 17] = "WORKOUT_TYPE";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["AVG_PACE_LO"] = 18] = "AVG_PACE_LO";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["AVG_PACE_HI"] = 19] = "AVG_PACE_HI";
    PM_Workout_Summary_Data_BLE_Payload[PM_Workout_Summary_Data_BLE_Payload["BLE_PAYLOAD_SIZE"] = 20] = "BLE_PAYLOAD_SIZE";
})(PM_Workout_Summary_Data_BLE_Payload || (exports.PM_Workout_Summary_Data_BLE_Payload = PM_Workout_Summary_Data_BLE_Payload = {}));
/** @internal */
var PM_Mux_Workout_Summary_Data_BLE_Payload;
(function (PM_Mux_Workout_Summary_Data_BLE_Payload) {
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["LOG_DATE_LO"] = 0] = "LOG_DATE_LO";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["LOG_DATE_HI"] = 1] = "LOG_DATE_HI";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["LOG_TIME_LO"] = 2] = "LOG_TIME_LO";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["LOG_TIME_HI"] = 3] = "LOG_TIME_HI";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["ELAPSED_TIME_LO"] = 4] = "ELAPSED_TIME_LO";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["ELAPSED_TIME_MID"] = 5] = "ELAPSED_TIME_MID";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["ELAPSED_TIME_HI"] = 6] = "ELAPSED_TIME_HI";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["DISTANCE_LO"] = 7] = "DISTANCE_LO";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["DISTANCE_MID"] = 8] = "DISTANCE_MID";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["DISTANCE_HI"] = 9] = "DISTANCE_HI";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["AVG_SPM"] = 10] = "AVG_SPM";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["END_HR"] = 11] = "END_HR";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["AVG_HR"] = 12] = "AVG_HR";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["MIN_HR"] = 13] = "MIN_HR";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["MAX_HR"] = 14] = "MAX_HR";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["AVG_DRAG_FACTOR"] = 15] = "AVG_DRAG_FACTOR";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["RECOVERY_HR"] = 16] = "RECOVERY_HR";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["WORKOUT_TYPE"] = 17] = "WORKOUT_TYPE";
    PM_Mux_Workout_Summary_Data_BLE_Payload[PM_Mux_Workout_Summary_Data_BLE_Payload["BLE_PAYLOAD_SIZE"] = 18] = "BLE_PAYLOAD_SIZE";
})(PM_Mux_Workout_Summary_Data_BLE_Payload || (exports.PM_Mux_Workout_Summary_Data_BLE_Payload = PM_Mux_Workout_Summary_Data_BLE_Payload = {}));
// C2 Rowing Service - Extra Workout Summary Data Characteristic
// BLE payload definitions
/** @internal */
var PM_Extra_Workout_Summary_Data_BLE_Payload;
(function (PM_Extra_Workout_Summary_Data_BLE_Payload) {
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["LOG_DATE_LO"] = 0] = "LOG_DATE_LO";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["LOG_DATE_HI"] = 1] = "LOG_DATE_HI";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["LOG_TIME_LO"] = 2] = "LOG_TIME_LO";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["LOG_TIME_HI"] = 3] = "LOG_TIME_HI";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["SPLIT_INT_TYPE"] = 4] = "SPLIT_INT_TYPE";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["SPLIT_INT_SIZE_LO"] = 5] = "SPLIT_INT_SIZE_LO";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["SPLIT_INT_SIZE_HI"] = 6] = "SPLIT_INT_SIZE_HI";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["SPLIT_INT_COUNT"] = 7] = "SPLIT_INT_COUNT";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["WORK_CALORIES_LO"] = 8] = "WORK_CALORIES_LO";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["WORK_CALORIES_HI"] = 9] = "WORK_CALORIES_HI";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["WATTS_LO"] = 10] = "WATTS_LO";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["WATTS_HI"] = 11] = "WATTS_HI";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["TOTAL_REST_DISTANCE_LO"] = 12] = "TOTAL_REST_DISTANCE_LO";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["TOTAL_REST_DISTANCE_MID"] = 13] = "TOTAL_REST_DISTANCE_MID";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["TOTAL_REST_DISTANCE_HI"] = 14] = "TOTAL_REST_DISTANCE_HI";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["INTERVAL_REST_TIME_LO"] = 15] = "INTERVAL_REST_TIME_LO";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["INTERVAL_REST_TIME_HI"] = 16] = "INTERVAL_REST_TIME_HI";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["AVG_CALORIES_LO"] = 17] = "AVG_CALORIES_LO";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["AVG_CALORIES_HI"] = 18] = "AVG_CALORIES_HI";
    PM_Extra_Workout_Summary_Data_BLE_Payload[PM_Extra_Workout_Summary_Data_BLE_Payload["DATA_BLE_PAYLOAD_SIZE"] = 19] = "DATA_BLE_PAYLOAD_SIZE";
})(PM_Extra_Workout_Summary_Data_BLE_Payload || (exports.PM_Extra_Workout_Summary_Data_BLE_Payload = PM_Extra_Workout_Summary_Data_BLE_Payload = {}));
;
/** @internal */
var PM_Mux_Extra_Workout_Summary_Data_BLE_Payload;
(function (PM_Mux_Extra_Workout_Summary_Data_BLE_Payload) {
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["LOG_DATE_LO"] = 0] = "LOG_DATE_LO";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["LOG_DATE_HI"] = 1] = "LOG_DATE_HI";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["LOG_TIME_LO"] = 2] = "LOG_TIME_LO";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["LOG_TIME_HI"] = 3] = "LOG_TIME_HI";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["SPLIT_INT_SIZE_LO"] = 4] = "SPLIT_INT_SIZE_LO";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["SPLIT_INT_SIZE_HI"] = 5] = "SPLIT_INT_SIZE_HI";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["SPLIT_INT_COUNT"] = 6] = "SPLIT_INT_COUNT";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["WORK_CALORIES_LO"] = 7] = "WORK_CALORIES_LO";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["WORK_CALORIES_HI"] = 8] = "WORK_CALORIES_HI";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["WATTS_LO"] = 9] = "WATTS_LO";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["WATTS_HI"] = 10] = "WATTS_HI";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["TOTAL_REST_DISTANCE_LO"] = 11] = "TOTAL_REST_DISTANCE_LO";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["TOTAL_REST_DISTANCE_MID"] = 12] = "TOTAL_REST_DISTANCE_MID";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["TOTAL_REST_DISTANCE_HI"] = 13] = "TOTAL_REST_DISTANCE_HI";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["INTERVAL_REST_TIME_LO"] = 14] = "INTERVAL_REST_TIME_LO";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["INTERVAL_REST_TIME_HI"] = 15] = "INTERVAL_REST_TIME_HI";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["AVG_CALORIES_LO"] = 16] = "AVG_CALORIES_LO";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["AVG_CALORIES_HI"] = 17] = "AVG_CALORIES_HI";
    PM_Mux_Extra_Workout_Summary_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary_Data_BLE_Payload["BLE_PAYLOAD_SIZE"] = 18] = "BLE_PAYLOAD_SIZE";
})(PM_Mux_Extra_Workout_Summary_Data_BLE_Payload || (exports.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload = PM_Mux_Extra_Workout_Summary_Data_BLE_Payload = {}));
/** @internal */
var PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload;
(function (PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload) {
    PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload["LOG_DATE_LO"] = 0] = "LOG_DATE_LO";
    PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload["LOG_DATE_HI"] = 1] = "LOG_DATE_HI";
    PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload["LOG_TIME_LO"] = 2] = "LOG_TIME_LO";
    PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload["LOG_TIME_HI"] = 3] = "LOG_TIME_HI";
    PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload["AVG_PACE_LO"] = 4] = "AVG_PACE_LO";
    PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload["AVG_PACE_HI"] = 5] = "AVG_PACE_HI";
    PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload["GAME_ID"] = 6] = "GAME_ID";
    PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload["GAME_SCORE_LO"] = 7] = "GAME_SCORE_LO";
    PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload["GAME_SCORE_HI"] = 8] = "GAME_SCORE_HI";
    PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload["MACHINE_TYPE"] = 9] = "MACHINE_TYPE";
    PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload[PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload["DATA_BLE_PAYLOAD_SIZE"] = 10] = "DATA_BLE_PAYLOAD_SIZE";
})(PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload || (exports.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload = PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload = {}));
;
// C2 Rowing Service - Heart Rate Belt Info Characteristic
// BLE payload definitions
/** @internal */
var PM_Heart_Rate_Belt_Info_BLE_Payload;
(function (PM_Heart_Rate_Belt_Info_BLE_Payload) {
    PM_Heart_Rate_Belt_Info_BLE_Payload[PM_Heart_Rate_Belt_Info_BLE_Payload["MANUFACTURER_ID"] = 0] = "MANUFACTURER_ID";
    PM_Heart_Rate_Belt_Info_BLE_Payload[PM_Heart_Rate_Belt_Info_BLE_Payload["DEVICE_TYPE"] = 1] = "DEVICE_TYPE";
    PM_Heart_Rate_Belt_Info_BLE_Payload[PM_Heart_Rate_Belt_Info_BLE_Payload["BELT_ID_LO"] = 2] = "BELT_ID_LO";
    PM_Heart_Rate_Belt_Info_BLE_Payload[PM_Heart_Rate_Belt_Info_BLE_Payload["BELT_ID_MID_LO"] = 3] = "BELT_ID_MID_LO";
    PM_Heart_Rate_Belt_Info_BLE_Payload[PM_Heart_Rate_Belt_Info_BLE_Payload["BELT_ID_MID_HI"] = 4] = "BELT_ID_MID_HI";
    PM_Heart_Rate_Belt_Info_BLE_Payload[PM_Heart_Rate_Belt_Info_BLE_Payload["BELT_ID_HI"] = 5] = "BELT_ID_HI";
    PM_Heart_Rate_Belt_Info_BLE_Payload[PM_Heart_Rate_Belt_Info_BLE_Payload["BLE_PAYLOAD_SIZE"] = 6] = "BLE_PAYLOAD_SIZE";
})(PM_Heart_Rate_Belt_Info_BLE_Payload || (exports.PM_Heart_Rate_Belt_Info_BLE_Payload = PM_Heart_Rate_Belt_Info_BLE_Payload = {}));
// Multiplexed Information Data Type IDs
/** @internal */
var PM_Multiplexed_Info_Type_ID;
(function (PM_Multiplexed_Info_Type_ID) {
    PM_Multiplexed_Info_Type_ID[PM_Multiplexed_Info_Type_ID["ROWING_GENERAL_STATUS"] = 49] = "ROWING_GENERAL_STATUS";
    PM_Multiplexed_Info_Type_ID[PM_Multiplexed_Info_Type_ID["ROWING_ADDITIONAL_STATUS1"] = 50] = "ROWING_ADDITIONAL_STATUS1";
    PM_Multiplexed_Info_Type_ID[PM_Multiplexed_Info_Type_ID["ROWING_ADDITIONAL_STATUS2"] = 51] = "ROWING_ADDITIONAL_STATUS2";
    PM_Multiplexed_Info_Type_ID[PM_Multiplexed_Info_Type_ID["STROKE_DATA_STATUS"] = 53] = "STROKE_DATA_STATUS";
    PM_Multiplexed_Info_Type_ID[PM_Multiplexed_Info_Type_ID["EXTRA_STROKE_DATA_STATUS"] = 54] = "EXTRA_STROKE_DATA_STATUS";
    PM_Multiplexed_Info_Type_ID[PM_Multiplexed_Info_Type_ID["SPLIT_INTERVAL_STATUS"] = 55] = "SPLIT_INTERVAL_STATUS";
    PM_Multiplexed_Info_Type_ID[PM_Multiplexed_Info_Type_ID["EXTRA_SPLIT_INTERVAL_STATUS"] = 56] = "EXTRA_SPLIT_INTERVAL_STATUS";
    PM_Multiplexed_Info_Type_ID[PM_Multiplexed_Info_Type_ID["WORKOUT_SUMMARY_STATUS"] = 57] = "WORKOUT_SUMMARY_STATUS";
    PM_Multiplexed_Info_Type_ID[PM_Multiplexed_Info_Type_ID["EXTRA_WORKOUT_SUMMARY_STATUS1"] = 58] = "EXTRA_WORKOUT_SUMMARY_STATUS1";
    PM_Multiplexed_Info_Type_ID[PM_Multiplexed_Info_Type_ID["HEART_RATE_BELT_INFO_STATUS"] = 59] = "HEART_RATE_BELT_INFO_STATUS";
    PM_Multiplexed_Info_Type_ID[PM_Multiplexed_Info_Type_ID["EXTRA_WORKOUT_SUMMARY_STATUS2"] = 60] = "EXTRA_WORKOUT_SUMMARY_STATUS2";
})(PM_Multiplexed_Info_Type_ID || (exports.PM_Multiplexed_Info_Type_ID = PM_Multiplexed_Info_Type_ID = {}));
