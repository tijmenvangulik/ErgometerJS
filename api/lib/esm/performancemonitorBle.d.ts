/**
 * Concept 2 ergometer Performance Monitor api for Cordova
 *
 * This will will work with the PM5
 *
 * Created by tijmen on 01-06-15.
 * License:
 *
 * Copyright 2016 Tijmen van Gulik (tijmen@vangulik.org)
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
import * as pubSub from "./pubsub.js";
import * as ble from "./ble/index.js";
import { PowerCurveSource, SampleRate, type AdditionalWorkoutSummaryData, type AdditionalWorkoutSummaryData2, type HeartRateBeltInformation, type RowingAdditionalSplitIntervalData, type RowingAdditionalStatus1, type RowingAdditionalStatus2, type RowingAdditionalStrokeData, type RowingGeneralStatus, type RowingSplitIntervalData, type RowingStrokeData, type WorkoutSummaryData } from "./typedefinitions.js";
import { PerformanceMonitorBase } from "./performancemonitorBase.js";
import { type ErrorHandler } from "./monitorBase.js";
export interface RowingGeneralStatusEvent extends pubSub.ISubscription {
    (data: RowingGeneralStatus): void;
}
export interface RowingAdditionalStatus1Event extends pubSub.ISubscription {
    (data: RowingAdditionalStatus1): void;
}
export interface RowingAdditionalStatus2Event extends pubSub.ISubscription {
    (data: RowingAdditionalStatus2): void;
}
export interface RowingStrokeDataEvent extends pubSub.ISubscription {
    (data: RowingStrokeData): void;
}
export interface RowingAdditionalStrokeDataEvent extends pubSub.ISubscription {
    (data: RowingAdditionalStrokeData): void;
}
export interface RowingSplitIntervalDataEvent extends pubSub.ISubscription {
    (data: RowingSplitIntervalData): void;
}
export interface RowingAdditionalSplitIntervalDataEvent extends pubSub.ISubscription {
    (data: RowingAdditionalSplitIntervalData): void;
}
export interface WorkoutSummaryDataEvent extends pubSub.ISubscription {
    (data: WorkoutSummaryData): void;
}
export interface AdditionalWorkoutSummaryDataEvent extends pubSub.ISubscription {
    (data: AdditionalWorkoutSummaryData): void;
}
export interface AdditionalWorkoutSummaryData2Event extends pubSub.ISubscription {
    (data: AdditionalWorkoutSummaryData2): void;
}
export interface HeartRateBeltInformationEvent extends pubSub.ISubscription {
    (data: HeartRateBeltInformation): void;
}
export interface DeviceInfo {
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
export declare class PerformanceMonitorBle extends PerformanceMonitorBase {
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
