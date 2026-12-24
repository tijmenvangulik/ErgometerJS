"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PerformanceMonitorBle = void 0;
const pubSub = require("./pubsub.js");
const ble = require("./ble/index.js");
const bleCentral = require("./ble/DriverBleCentral.js");
const utils = require("./utils.js");
const performancemonitorBase_js_1 = require("./performancemonitorBase.js");
const monitorBase_js_1 = require("./monitorBase.js");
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
class PerformanceMonitorBle extends performancemonitorBase_js_1.PerformanceMonitorBase {
    constructor() {
        super(...arguments);
        this._devices = [];
        this._multiplex = false;
        this._sampleRate = 1 /* SampleRate.rate500ms */;
        //disabled the auto reconnect, because it reconnects while the connection on the device is switched off
        //this causes some strange state on the device which breaks communcation after reconnecting
        this._autoReConnect = false;
        this._generalStatusEventAttachedByPowerCurve = false;
        this._powerCurveSource = 1 /* PowerCurveSource.ble */;
        //true when the force curve characteristic could not be enabled on this connection, then csafe is used
        this._forceCurveCharacteristicFailed = false;
        this._forceCurveMultiplexLogged = false;
        //the force curve which is being received over the force curve characteristic
        this._forceCurve = [];
        this._forceCurveNotificationCount = 0; //0 when no curve is being received
        this._forceCurveNotificationsReceived = 0;
        this._forceCurveLastSequence = 0;
        this._forceCurveLastTime = 0;
        this._recording = false;
        this._registeredGuids = {};
    }
    get recordingDriver() {
        if (!this._recordingDriver) {
            this._recordingDriver = new ble.RecordingDriver(this, this._driver);
        }
        return this._recordingDriver;
    }
    set driver(value) {
        this._driver = value;
    }
    get recording() {
        return this._recording;
    }
    set recording(value) {
        this._recording = value;
        if (value)
            this.recordingDriver.startRecording();
    }
    get replayDriver() {
        if (!this._replayDriver)
            this._replayDriver = new ble.ReplayDriver(this, this._driver);
        return this._replayDriver;
    }
    get replaying() {
        return this.replayDriver.playing;
    }
    replay(events) {
        this.replayDriver.replay(events);
    }
    set replaying(value) {
        this.replayDriver.playing = value;
    }
    get recordingEvents() {
        return this.recordingDriver.events;
    }
    set recordingEvents(value) {
        this.recordingDriver.events = value;
    }
    get driver() {
        if (this.recording) {
            return this.recordingDriver;
        }
        else if (this.replaying)
            return this.replayDriver;
        else
            return this._driver;
    }
    /**
     * when the connection is lost re-connect
     * @returns {boolean}
     */
    get autoReConnect() {
        return this._autoReConnect;
    }
    /**
     *
     * when the connection is lost re-connect
     * @param value
     */
    set autoReConnect(value) {
        this._autoReConnect = value;
    }
    /**
     * On some android phones you can connect to a limited number of events. Use the multiplex property to overcome
     * this problem. When the multi plex mode is switched on the data send to the device can be a a bit different, see
     * the documentation in the properties You must set the multi plex property before connecting
     *
     * @returns {boolean}
     */
    get multiplex() {
        return this._multiplex;
    }
    /**
     * On some android phones you can connect to a limited number of events. Use the multiplex property to overcome
     * this problem. When the multi plex mode is switched on the data send to the device can be a a bit different, see
     * the documentation in the properties You must set the multi plex property before connecting
     * @param value
     */
    set multiplex(value) {
        if (value != this._multiplex) {
            if (this.connectionState >= monitorBase_js_1.MonitorConnectionState.servicesFound)
                throw "property multiplex can not be changed after the connection is made.";
            this._multiplex = value;
        }
    }
    /**
     * Where the force curve of the powerCurveEvent comes from:
     * - PowerCurveSource.ble (default): the PM5 sends the curve after every drive over its force curve data characteristic (0x003D).
     *   When the monitor does not have this characteristic (older firmware) or in multiplex mode, csafe is used.
     * - PowerCurveSource.csafe: after every drive the curve is asked with the csafe command getPowerCurve (the default before 1.8.2).
     * It can be changed at any time, also while connected.
     */
    get powerCurveSource() {
        return this._powerCurveSource;
    }
    set powerCurveSource(value) {
        if (value !== this._powerCurveSource) {
            this._powerCurveSource = value;
            this.enableDisableNotification().catch(this.getErrorHandlerFunc(""));
        }
    }
    /**
     * The source the force curve really comes from: csafe when powerCurveSource is ble but the force curve
     * characteristic can not be used (multiplex mode, or the monitor does not have it).
     */
    get powerCurveSourceInUse() {
        return this._powerCurveSource === 1 /* PowerCurveSource.ble */ && !this._forceCurveCharacteristicFailed && !this.multiplex ?
            1 /* PowerCurveSource.ble */ : 0 /* PowerCurveSource.csafe */;
    }
    /**
     * an array of of performance monitor devices which where found during the scan.
     * the array is sorted by connection quality (best on top)
     *
     * @returns {DeviceInfo[]}
     */
    get devices() {
        return this._devices;
    }
    /**
     * The values of the last rowingGeneralStatus event
     *
     * @returns {RowingGeneralStatus}
     */
    get rowingGeneralStatus() {
        return this._rowingGeneralStatus;
    }
    /**
     * The values of the last rowingAdditionalStatus1 event
     * @returns {RowingAdditionalStatus1}
     */
    get rowingAdditionalStatus1() {
        return this._rowingAdditionalStatus1;
    }
    /**
     * The values of the last RowingAdditionalStatus2 event
     * @returns {RowingAdditionalStatus2}
     */
    get rowingAdditionalStatus2() {
        return this._rowingAdditionalStatus2;
    }
    /**
     *  The values of the last rowingStrokeData event
     * @returns {RowingStrokeData}
     */
    get rowingStrokeData() {
        return this._rowingStrokeData;
    }
    /**
     * The values of the last rowingAdditionalStrokeData event
     * @returns {RowingAdditionalStrokeData}
     */
    get rowingAdditionalStrokeData() {
        return this._rowingAdditionalStrokeData;
    }
    /**
     * The values of the last rowingSplitIntervalData event
     * @returns {RowingSplitIntervalData}
     */
    get rowingSplitIntervalData() {
        return this._rowingSplitIntervalData;
    }
    /**
     * The values of the last rowingAdditionalSplitIntervalData event
     * @returns {RowingAdditionalSplitIntervalData}
     */
    get rowingAdditionalSplitIntervalData() {
        return this._rowingAdditionalSplitIntervalData;
    }
    /**
     * The values of the last workoutSummaryData event
     * @returns {WorkoutSummaryData}
     */
    get workoutSummaryData() {
        return this._workoutSummaryData;
    }
    /**
     * The values of the last additionalWorkoutSummaryData event
     * @returns {AdditionalWorkoutSummaryData}
     */
    get additionalWorkoutSummaryData() {
        return this._additionalWorkoutSummaryData;
    }
    /**
     * The values of the last AdditionalWorkoutSummaryData2 event
     * @returns {AdditionalWorkoutSummaryData2}
     */
    get additionalWorkoutSummaryData2() {
        return this._additionalWorkoutSummaryData2;
    }
    /**
     * The values of the last heartRateBeltInformation event
     * @returns {HeartRateBeltInformation}
     */
    get heartRateBeltInformation() {
        return this._heartRateBeltInformation;
    }
    /**
     * read rowingGeneralStatus data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingGeneralStatusEvent>}
     */
    get rowingGeneralStatusEvent() {
        return this._rowingGeneralStatusEvent;
    }
    /**
     * read rowingGeneralStatus1 data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingAdditionalStatus1Event>}
     */
    get rowingAdditionalStatus1Event() {
        return this._rowingAdditionalStatus1Event;
    }
    /**
     * read rowingAdditionalStatus2 data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingAdditionalStatus2Event>}
     */
    get rowingAdditionalStatus2Event() {
        return this._rowingAdditionalStatus2Event;
    }
    /**
     * read rowingStrokeData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingStrokeDataEvent>}
     */
    get rowingStrokeDataEvent() {
        return this._rowingStrokeDataEvent;
    }
    /**
     * read rowingAdditionalStrokeData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingAdditionalStrokeDataEvent>}
     */
    get rowingAdditionalStrokeDataEvent() {
        return this._rowingAdditionalStrokeDataEvent;
    }
    /**
     * read rowingSplitIntervalDat data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingSplitIntervalDataEvent>}
     */
    get rowingSplitIntervalDataEvent() {
        return this._rowingSplitIntervalDataEvent;
    }
    /**
     * read rowingAdditionalSplitIntervalData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingAdditionalSplitIntervalDataEvent>}
     */
    get rowingAdditionalSplitIntervalDataEvent() {
        return this._rowingAdditionalSplitIntervalDataEvent;
    }
    /**
     * read workoutSummaryData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<WorkoutSummaryDataEvent>}
     */
    get workoutSummaryDataEvent() {
        return this._workoutSummaryDataEvent;
    }
    /**
     * read additionalWorkoutSummaryData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<AdditionalWorkoutSummaryDataEvent>}
     */
    get additionalWorkoutSummaryDataEvent() {
        return this._additionalWorkoutSummaryDataEvent;
    }
    /**
     * read additionalWorkoutSummaryData2 data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<AdditionalWorkoutSummaryData2Event>}
     */
    get additionalWorkoutSummaryData2Event() {
        return this._additionalWorkoutSummaryData2Event;
    }
    /**
     * read heartRateBeltInformation data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<HeartRateBeltInformationEvent>}
     */
    get heartRateBeltInformationEvent() {
        return this._heartRateBeltInformationEvent;
    }
    /**
     * Get device information of the connected device.
     * @returns {DeviceInfo}
     */
    get deviceInfo() {
        return this._deviceInfo;
    }
    /**
     * read the performance montitor sample rate. By default this is 500 ms
     * @returns {number}
     */
    get sampleRate() {
        return this._sampleRate;
    }
    /**
     * Change the performance monitor sample rate.
     * @param value
     */
    set sampleRate(value) {
        if (value != this._sampleRate) {
            var dataView = new DataView(new ArrayBuffer(1));
            dataView.setUint8(0, value);
            this.driver.writeCharacteristic(ble.PMROWING_SERVICE, ble.ROWING_STATUS_SAMPLE_RATE_CHARACTERISIC, dataView)
                .then(() => {
                this._sampleRate = value;
            }, this.getErrorHandlerFunc("Can not set sample rate"));
        }
    }
    /**
     * disconnect the current connected device
     */
    disconnect() {
        if (this.connectionState >= monitorBase_js_1.MonitorConnectionState.deviceReady) {
            this.driver.disconnect();
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.deviceReady);
        }
    }
    clearAllBuffers() {
        super.clearAllBuffers(); //also clear the waiting csafe buffers and send queue
        this.clearRegisterdGuids();
        this._forceCurveCharacteristicFailed = false;
        this._forceCurveNotificationCount = 0;
    }
    /**
     *
     */
    enableMultiplexNotification() {
        //enableNotification only enables once, the registration is cleared on (re)connect
        return this.enableNotification(ble.PMROWING_SERVICE, ble.MULTIPLEXED_INFO_CHARACTERISIC, (data) => { this.handleDataCallbackMulti(data); })
            .catch(this.getErrorHandlerFunc("Can not enable multiplex"));
    }
    /**
     *
     */
    disableMultiPlexNotification() {
        //disableNotification only disables when it is enabled
        return this.disableNotification(ble.PMROWING_SERVICE, ble.MULTIPLEXED_INFO_CHARACTERISIC)
            .catch(this.getErrorHandlerFunc("can not disable multiplex"));
    }
    clearRegisterdGuids() {
        this._registeredGuids = {};
    }
    enableNotification(serviceUIID, characteristicUUID, receive) {
        if (this._registeredGuids[characteristicUUID] === 1)
            return Promise.resolve();
        this._registeredGuids[characteristicUUID] = 1;
        return this.driver.enableNotification(serviceUIID, characteristicUUID, receive);
    }
    disableNotification(serviceUIID, characteristicUUID) {
        if (this._registeredGuids[characteristicUUID] === 1) {
            this._registeredGuids[characteristicUUID] = 0;
            return this.driver.disableNotification(serviceUIID, characteristicUUID);
        }
        return Promise.resolve();
    }
    /**
     *
     */
    enableDisableNotification() {
        super.enableDisableNotification();
        var promises = [];
        var enableMultiPlex = false;
        if (this.connectionState >= monitorBase_js_1.MonitorConnectionState.servicesFound) {
            if (this.rowingGeneralStatusEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex = true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE, ble.ROWING_STATUS_CHARACTERISIC, (data) => {
                        this.handleDataCallback(data, this.handleRowingGeneralStatus);
                    }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)
                    promises.push(this.disableNotification(ble.PMROWING_SERVICE, ble.ROWING_STATUS_CHARACTERISIC)
                        .catch(this.getErrorHandlerFunc("")));
            }
            if (this.rowingAdditionalStatus1Event.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex = true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE, ble.EXTRA_STATUS1_CHARACTERISIC, (data) => {
                        this.handleDataCallback(data, this.handleRowingAdditionalStatus1);
                    }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)
                    promises.push(this.disableNotification(ble.PMROWING_SERVICE, ble.EXTRA_STATUS1_CHARACTERISIC)
                        .catch(this.getErrorHandlerFunc("")));
            }
            if (this.rowingAdditionalStatus2Event.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex = true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE, ble.EXTRA_STATUS2_CHARACTERISIC, (data) => {
                        this.handleDataCallback(data, this.handleRowingAdditionalStatus2);
                    }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)
                    promises.push(this.disableNotification(ble.PMROWING_SERVICE, ble.EXTRA_STATUS2_CHARACTERISIC)
                        .catch(this.getErrorHandlerFunc("")));
            }
            if (this.rowingStrokeDataEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex = true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE, ble.STROKE_DATA_CHARACTERISIC, (data) => {
                        this.handleDataCallback(data, this.handleRowingStrokeData);
                    }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)
                    promises.push(this.disableNotification(ble.PMROWING_SERVICE, ble.STROKE_DATA_CHARACTERISIC)
                        .catch(this.getErrorHandlerFunc("")));
            }
            if (this.rowingAdditionalStrokeDataEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex = true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE, ble.EXTRA_STROKE_DATA_CHARACTERISIC, (data) => {
                        this.handleDataCallback(data, this.handleRowingAdditionalStrokeData);
                    }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)
                    promises.push(this.disableNotification(ble.PMROWING_SERVICE, ble.EXTRA_STROKE_DATA_CHARACTERISIC)
                        .catch(this.getErrorHandlerFunc("")));
            }
            if (this.rowingSplitIntervalDataEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex = true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE, ble.SPLIT_INTERVAL_DATA_CHARACTERISIC, (data) => {
                        this.handleDataCallback(data, this.handleRowingSplitIntervalData);
                    }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)
                    promises.push(this.disableNotification(ble.PMROWING_SERVICE, ble.SPLIT_INTERVAL_DATA_CHARACTERISIC)
                        .catch(this.getErrorHandlerFunc("")));
            }
            if (this.rowingAdditionalSplitIntervalDataEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex = true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE, ble.EXTRA_SPLIT_INTERVAL_DATA_CHARACTERISIC, (data) => {
                        this.handleDataCallback(data, this.handleRowingAdditionalSplitIntervalData);
                    }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)
                    promises.push(this.disableNotification(ble.PMROWING_SERVICE, ble.EXTRA_SPLIT_INTERVAL_DATA_CHARACTERISIC)
                        .catch(this.getErrorHandlerFunc("")));
            }
            if (this.workoutSummaryDataEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex = true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE, ble.ROWING_SUMMARY_CHARACTERISIC, (data) => {
                        this.handleDataCallback(data, this.handleWorkoutSummaryData);
                    }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)
                    promises.push(this.disableNotification(ble.PMROWING_SERVICE, ble.ROWING_SUMMARY_CHARACTERISIC)
                        .catch(this.getErrorHandlerFunc("")));
            }
            if (this.additionalWorkoutSummaryDataEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex = true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE, ble.EXTRA_ROWING_SUMMARY_CHARACTERISIC, (data) => {
                        this.handleDataCallback(data, this.handleAdditionalWorkoutSummaryData);
                    }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)
                    promises.push(this.disableNotification(ble.PMROWING_SERVICE, ble.EXTRA_ROWING_SUMMARY_CHARACTERISIC)
                        .catch(this.getErrorHandlerFunc("")));
            }
            if (this.additionalWorkoutSummaryData2Event.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex = true;
                }
                //this data is only available for multi ples
            }
            if (this.heartRateBeltInformationEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex = true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE, ble.HEART_RATE_BELT_INFO_CHARACTERISIC, (data) => {
                        this.handleDataCallback(data, this.handleHeartRateBeltInformation);
                    }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)
                    promises.push(this.disableNotification(ble.PMROWING_SERVICE, ble.HEART_RATE_BELT_INFO_CHARACTERISIC)
                        .catch(this.getErrorHandlerFunc("")));
            }
            var useForceCurveCharacteristic = this.powerCurveEvent.count > 0 && this.useForceCurveCharacteristic();
            if (this.powerCurveEvent.count > 0 && !useForceCurveCharacteristic) {
                //when the status changes collect the power info
                if (!this._generalStatusEventAttachedByPowerCurve) {
                    this._generalStatusEventAttachedByPowerCurve = true;
                    this.rowingGeneralStatusEvent.sub(this, this.onPowerCurveRowingGeneralStatus);
                }
            }
            else {
                if (this._generalStatusEventAttachedByPowerCurve) {
                    this._generalStatusEventAttachedByPowerCurve = false;
                    this.rowingGeneralStatusEvent.unsub(this.onPowerCurveRowingGeneralStatus);
                }
            }
            if (useForceCurveCharacteristic)
                promises.push(this.enableForceCurveNotification());
            else
                promises.push(this.disableNotification(ble.PMROWING_SERVICE, ble.FORCE_CURVE_DATA_CHARACTERISIC)
                    .catch(this.getErrorHandlerFunc("")));
            if (this.multiplex && enableMultiPlex) {
                enableMultiPlex = true;
                promises.push(this.enableMultiplexNotification());
            }
            else
                promises.push(this.disableMultiPlexNotification());
        }
        //utils.promiseAllSync(promisses) or use a slower method
        return Promise.all(promises).then(() => {
            return Promise.resolve();
        });
    }
    onPowerCurveRowingGeneralStatus(data) {
        if (this.logLevel >= monitorBase_js_1.LogLevel.trace)
            this.traceInfo('RowingGeneralStatus:' + JSON.stringify(data));
        //test to receive the power curve
        if (this.rowingGeneralStatus && this.rowingGeneralStatus.strokeState != data.strokeState) {
            if (data.strokeState == 4 /* StrokeState.recoveryState */) {
                //send a power curve request
                this.newCsafeBuffer()
                    .getPowerCurve({
                    onDataReceived: (curve) => {
                        this.powerCurveEvent.pub(curve);
                        this._powerCurve = curve;
                    }
                })
                    .send();
            }
        }
    }
    /**
     * true when the force curve is received with the force curve data characteristic instead of csafe
     */
    useForceCurveCharacteristic() {
        if (this._powerCurveSource !== 1 /* PowerCurveSource.ble */ || this._forceCurveCharacteristicFailed)
            return false;
        if (this.multiplex) {
            //the multiplexed characteristic has no force curve
            if (!this._forceCurveMultiplexLogged) {
                this._forceCurveMultiplexLogged = true;
                this.showInfo("The force curve characteristic can not be used in multiplex mode, the force curve is read with csafe.");
            }
            return false;
        }
        return true;
    }
    enableForceCurveNotification() {
        return this.enableNotification(ble.PMROWING_SERVICE, ble.FORCE_CURVE_DATA_CHARACTERISIC, (data) => {
            this.handleDataCallback(data, this.handleForceCurveData);
        }).catch((e) => {
            //older firmware does not have this characteristic, use csafe for this connection
            this._registeredGuids[ble.FORCE_CURVE_DATA_CHARACTERISIC] = 0;
            this._forceCurveCharacteristicFailed = true;
            this.showInfo("The force curve characteristic is not available (" + e + "), the force curve is read with csafe.");
            return this.enableDisableNotification();
        });
    }
    /**
     * Receives the force curve data characteristic (0x003D). The PM sends one curve after the drive, split over
     * several notifications of at most 20 bytes:
     * byte 0: high nibble the number of notifications of the curve, low nibble the number of 16 bit words in this one
     * byte 1: sequence number
     * then the words, little endian
     */
    handleForceCurveData(data) {
        if (this.logLevel >= monitorBase_js_1.LogLevel.trace)
            this.traceInfo("force curve data: " + utils.typedArrayToHexString(new Uint8Array(data.buffer, data.byteOffset, data.byteLength)));
        if (data.byteLength < 2)
            return;
        var header = data.getUint8(0);
        var notificationCount = header >> 4;
        var wordCount = Math.min(header & 0x0F, Math.floor((data.byteLength - 2) / 2));
        var sequence = data.getUint8(1);
        var now = utils.getTime();
        if (this._forceCurveNotificationCount > 0) {
            //the notifications of one curve come directly after each other. Start again when one is missing,
            //so a lost notification costs one curve. The sequence number may count the notifications or the curves.
            var sameCurve = notificationCount === this._forceCurveNotificationCount &&
                (sequence === this._forceCurveLastSequence || sequence === ((this._forceCurveLastSequence + 1) & 0xFF)) &&
                now - this._forceCurveLastTime < 500;
            if (!sameCurve) {
                this.traceInfo("force curve: notification missing, the curve is skipped");
                this._forceCurveNotificationCount = 0;
            }
        }
        if (this._forceCurveNotificationCount === 0) {
            this._forceCurve = [];
            this._forceCurveNotificationCount = Math.max(notificationCount, 1);
            this._forceCurveNotificationsReceived = 0;
        }
        this._forceCurveLastSequence = sequence;
        this._forceCurveLastTime = now;
        this._forceCurveNotificationsReceived++;
        for (var i = 0; i < wordCount; i++)
            this._forceCurve.push(data.getUint16(2 + i * 2, true));
        if (this._forceCurveNotificationsReceived >= this._forceCurveNotificationCount) {
            var curve = this._forceCurve;
            this._forceCurve = [];
            this._forceCurveNotificationCount = 0;
            if (curve.length > 0) {
                this._powerCurve = curve;
                this.powerCurveEvent.pub(curve);
            }
        }
    }
    currentDriverIsWebBlueTooth() {
        return this._driver instanceof ble.DriverWebBlueTooth;
    }
    initDriver() {
        if (bleCentral.available())
            this._driver = new bleCentral.DriverBleCentral([ble.PMDEVICE]);
        else if ((typeof bleat !== 'undefined') && bleat)
            this._driver = new ble.DriverBleat();
        else if ((typeof simpleBLE !== 'undefined') && simpleBLE)
            this._driver = new ble.DriverSimpleBLE();
        else if (ble.hasWebBlueTooth())
            this._driver = new ble.DriverWebBlueTooth(this, [ble.PMDEVICE], [ble.PMDEVICE_INFO_SERVICE, ble.PMCONTROL_SERVICE, ble.PMROWING_SERVICE]);
        else
            this.handleError("No suitable blue tooth driver found to connect to the ergometer. You need to load bleat on native platforms and a browser with web blue tooth capability.");
    }
    checkInitDriver() {
        if (!this._driver)
            this.initDriver();
        if (!this._driver)
            throw "No suitable blue tooth driver found to connect to the ergometer.";
    }
    /**
     *
     */
    initialize() {
        super.initialize();
        this._splitCommandsWhenToBigErrorMessage = true;
        this._receivePartialBuffers = true;
        /*document.addEventListener(
            'deviceready',
             ()=> {
                 evothings.scriptsLoaded(()=>{
                     this.onDeviceReady();})},
            false);   */
        this.initDriver();
        var enableDisableFunc = () => { this.enableDisableNotification().catch(this.handleError); };
        this._rowingGeneralStatusEvent = new pubSub.Event();
        this.rowingGeneralStatusEvent.registerChangedEvent(enableDisableFunc);
        this._rowingAdditionalStatus1Event = new pubSub.Event();
        this.rowingAdditionalStatus1Event.registerChangedEvent(enableDisableFunc);
        this._rowingAdditionalStatus2Event = new pubSub.Event();
        this.rowingAdditionalStatus2Event.registerChangedEvent(enableDisableFunc);
        this._rowingStrokeDataEvent = new pubSub.Event();
        this.rowingStrokeDataEvent.registerChangedEvent(enableDisableFunc);
        this._rowingAdditionalStrokeDataEvent = new pubSub.Event();
        this.rowingAdditionalStrokeDataEvent.registerChangedEvent(enableDisableFunc);
        this._rowingSplitIntervalDataEvent = new pubSub.Event();
        this.rowingSplitIntervalDataEvent.registerChangedEvent(enableDisableFunc);
        this._rowingAdditionalSplitIntervalDataEvent = new pubSub.Event();
        this.rowingAdditionalSplitIntervalDataEvent.registerChangedEvent(enableDisableFunc);
        this._workoutSummaryDataEvent = new pubSub.Event();
        this.workoutSummaryDataEvent.registerChangedEvent(enableDisableFunc);
        this._additionalWorkoutSummaryDataEvent = new pubSub.Event();
        this.additionalWorkoutSummaryDataEvent.registerChangedEvent(enableDisableFunc);
        this._additionalWorkoutSummaryData2Event = new pubSub.Event();
        this.additionalWorkoutSummaryData2Event.registerChangedEvent(enableDisableFunc);
        this._heartRateBeltInformationEvent = new pubSub.Event();
        this.heartRateBeltInformationEvent.registerChangedEvent(enableDisableFunc);
    }
    /**
     * When low level initialization complete, this function is called.
     */
    /*
    protected onDeviceReady() {
        // Report status.
       this.changeConnectionState( MonitorConnectionState.deviceReady);
        if (this._active)
          this.startConnection();

    }
    */
    /**
     *
     * @param device
     */
    removeDevice(device) {
        var index = this._devices.indexOf(device);
        if (index >= 0)
            this._devices.splice(index, 1);
    }
    /**
     *
     * @param device
     */
    addDevice(device) {
        var existing = this.findDevice(device.name);
        if (existing)
            this.removeDevice(existing);
        this._devices.push(device);
        //sort on hightest quality above
        this._devices.sort((device1, device2) => { return device2.quality - device1.quality; });
    }
    /**
     *
     * @param name
     * @returns {DeviceInfo}
     */
    findDevice(name) {
        var result = null;
        this._devices.forEach((device) => {
            if (device.name == name)
                result = device;
        });
        return result;
    }
    /**
     *
     */
    stopScan() {
        if (this.connectionState == monitorBase_js_1.MonitorConnectionState.scanning) {
            this.driver.stopScan();
        }
    }
    /**
     * Scan for device use the deviceFound to connect .
     * @param deviceFound
     */
    startScan(deviceFound, errorFn) {
        try {
            this.checkInitDriver();
            this._devices = [];
            // Save it for next time we use the this.
            //localStorage.setItem('deviceName', this._deviceName);
            // Call stop before you start, just in case something else is running.
            this.stopScan();
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.scanning);
            // Only report s once.
            //evothings.easyble.reportDeviceOnce(true);
            return this.driver.startScan((device) => {
                // Do not show un-named devices.
                /*var deviceName = device.advertisementData ?
                 device.advertisementData.kCBAdvDataLocalName : null;
                 */
                if (!device.name) {
                    return;
                }
                // Print "name : mac address" for every device found.
                this.debugInfo(device.name + ' : ' + device.address.toString().split(':').join(''));
                // If my device is found connect to it.
                //find any thing starting with PM and then a number a space and a serial number
                if (device.name.match(/PM\d \d*/g)) {
                    this.showInfo('Status: DeviceInfo found: ' + device.name);
                    var deviceInfo = {
                        connected: false,
                        _internalDevice: device,
                        name: device.name,
                        address: device.address,
                        quality: 2 * (device.rssi + 100)
                    };
                    this.addDevice(deviceInfo);
                    if (deviceFound && deviceFound(deviceInfo)) {
                        this.connectToDevice(deviceInfo.name);
                    }
                }
            }).then(() => {
                this.showInfo('Status: Scanning...');
            }).catch(this.getErrorHandlerFunc("Scan error", (e) => {
                if (errorFn)
                    errorFn(e);
                if (this.connectionState < monitorBase_js_1.MonitorConnectionState.connected)
                    this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.deviceReady);
            }));
        }
        catch (e) {
            if (this.connectionState < monitorBase_js_1.MonitorConnectionState.connected)
                this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.inactive);
            this.getErrorHandlerFunc("Scan error", errorFn)(e);
            return Promise.reject(e);
        }
    }
    /**
     * connect to a specific device. This should be a PM5 device which is found by the startScan. You can
     * only call this function after startScan is called. Connection to a device will stop the scan.
     * @param deviceName
     */
    connectToDevice(deviceName) {
        this.showInfo('Status: Connecting...');
        this.stopScan();
        this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.connecting);
        var deviceInfo = this.findDevice(deviceName);
        if (!deviceInfo)
            throw `Device ${deviceName} not found`;
        this._deviceInfo = deviceInfo;
        return this.driver.connect(deviceInfo._internalDevice, () => {
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.deviceReady);
            this.showInfo('Disconnected');
            if (this.autoReConnect && !this.currentDriverIsWebBlueTooth()) {
                //do not auto connect too quick otherwise it will reconnect when
                //the device has triggered a disconenct and it will end up half disconnected
                setTimeout(() => {
                    this.startScan((device) => {
                        return device.name == deviceName;
                    });
                }, 2000);
            }
        }).then(() => {
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.connected);
            this.showInfo('Status: Connected');
            return this.readPheripheralInfo();
        }).then(() => {
            // Debug logging of all services, characteristics and descriptors
            // reported by the BLE board.
            this.deviceConnected();
        }).catch((errorCode) => {
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.deviceReady);
            this.handleError(errorCode);
        });
    }
    /**
     * the promise is never fail
     * @param serviceUUID
     * @param UUID
     * @param readValue
     */
    readStringCharacteristic(serviceUUID, UUID) {
        return new Promise((resolve, reject) => {
            this.driver.readCharacteristic(serviceUUID, UUID).then((data) => {
                resolve(utils.bufferToString(data));
            }, reject);
        });
    }
    /**
     * the promise will never fail
     * @param done
     */
    readSampleRate() {
        return this.driver.readCharacteristic(ble.PMROWING_SERVICE, ble.ROWING_STATUS_SAMPLE_RATE_CHARACTERISIC)
            .then((data) => {
            var view = new DataView(data);
            this._sampleRate = view.getUint8(0);
        });
    }
    /**
     *
     * @param done
     */
    readPheripheralInfo() {
        return new Promise((resolve, reject) => {
            Promise.all([
                this.readStringCharacteristic(ble.PMDEVICE_INFO_SERVICE, ble.SERIALNUMBER_CHARACTERISTIC)
                    .then((value) => {
                    this._deviceInfo.serial = value;
                }),
                this.readStringCharacteristic(ble.PMDEVICE_INFO_SERVICE, ble.HWREVISION_CHARACTERISIC)
                    .then((value) => {
                    this._deviceInfo.hardwareRevision = value;
                }),
                this.readStringCharacteristic(ble.PMDEVICE_INFO_SERVICE, ble.FWREVISION_CHARACTERISIC)
                    .then((value) => {
                    this._deviceInfo.firmwareRevision = value;
                }),
                this.readStringCharacteristic(ble.PMDEVICE_INFO_SERVICE, ble.MANUFNAME_CHARACTERISIC)
                    .then((value) => {
                    this._deviceInfo.manufacturer = value;
                    this._deviceInfo.connected = true;
                }),
                this.readSampleRate()
            ]).then(() => { resolve(); }, (e) => { this.handleError(e); resolve(e); }); //log erro let not get this into the way of connecting
        });
    }
    /**
     *
     * @param data
     */
    handleRowingGeneralStatus(data) {
        var parsed = {
            elapsedTime: utils.getUint24(data, 0 /* ble.PM_Rowing_Status_BLE_Payload.ELAPSED_TIME_LO */) * 10, //in mili seconds
            distance: utils.getUint24(data, 3 /* ble.PM_Rowing_Status_BLE_Payload.DISTANCE_LO */) / 10,
            workoutType: data.getUint8(6 /* ble.PM_Rowing_Status_BLE_Payload.WORKOUT_TYPE */),
            intervalType: data.getUint8(7 /* ble.PM_Rowing_Status_BLE_Payload.INTERVAL_TYPE */),
            workoutState: data.getUint8(8 /* ble.PM_Rowing_Status_BLE_Payload.WORKOUT_STATE */),
            rowingState: data.getUint8(9 /* ble.PM_Rowing_Status_BLE_Payload.ROWING_STATE */),
            strokeState: data.getUint8(10 /* ble.PM_Rowing_Status_BLE_Payload.STROKE_STATE */),
            totalWorkDistance: utils.getUint24(data, 11 /* ble.PM_Rowing_Status_BLE_Payload.TOTAL_WORK_DISTANCE_LO */),
            workoutDuration: utils.getUint24(data, 14 /* ble.PM_Rowing_Status_BLE_Payload.WORKOUT_DURATION_LO */),
            workoutDurationType: data.getUint8(17 /* ble.PM_Rowing_Status_BLE_Payload.WORKOUT_DURATION_TYPE */),
            dragFactor: data.getUint8(18 /* ble.PM_Rowing_Status_BLE_Payload.DRAG_FACTOR */),
        };
        if (parsed.workoutDurationType == 0 /* WorkoutDurationType.time */)
            parsed.workoutDuration = parsed.workoutDuration * 10; //in mili seconds
        if (JSON.stringify(this.rowingGeneralStatus) !== JSON.stringify(parsed)) {
            this.rowingGeneralStatusEvent.pub(parsed);
            this._rowingGeneralStatus = parsed;
        }
    }
    calcPace(lowByte, highByte) {
        return (lowByte + highByte * 256) * 10;
    }
    /**
     *
     * @param data
     */
    handleRowingAdditionalStatus1(data) {
        var parsed = {
            elapsedTime: utils.getUint24(data, 0 /* ble.PM_Extra_Status1_BLE_Payload.ELAPSED_TIME_LO */) * 10, //in mili seconds
            speed: data.getUint16(3 /* ble.PM_Extra_Status1_BLE_Payload.SPEED_LO */, true) / 1000, // m/s
            strokeRate: data.getUint8(5 /* ble.PM_Extra_Status1_BLE_Payload.STROKE_RATE */),
            heartRate: utils.valueToNullValue(data.getUint8(6 /* ble.PM_Extra_Status1_BLE_Payload.HEARTRATE */), 255),
            currentPace: this.calcPace(data.getUint8(7 /* ble.PM_Extra_Status1_BLE_Payload.CURRENT_PACE_LO */), data.getUint8(8 /* ble.PM_Extra_Status1_BLE_Payload.CURRENT_PACE_HI */)),
            averagePace: this.calcPace(data.getUint8(9 /* ble.PM_Extra_Status1_BLE_Payload.AVG_PACE_LO */), data.getUint8(10 /* ble.PM_Extra_Status1_BLE_Payload.AVG_PACE_HI */)),
            restDistance: data.getUint16(11 /* ble.PM_Extra_Status1_BLE_Payload.REST_DISTANCE_LO */, true),
            restTime: utils.getUint24(data, 13 /* ble.PM_Extra_Status1_BLE_Payload.REST_TIME_LO */) * 10, //mili seconds
            averagePower: null,
            ergMachineType: null
        };
        if (data.byteLength > 17 /* ble.PM_Mux_Extra_Status1_BLE_Payload.AVG_POWER_HI */) //multiplexed only (19 bytes incl. erg machine type)
            parsed.averagePower = data.getUint16(16 /* ble.PM_Mux_Extra_Status1_BLE_Payload.AVG_POWER_LO */, true);
        //the erg machine type is the last byte: byte 16 of the characteristic (17 bytes), byte 18 when multiplexed (19 bytes)
        if (data.byteLength > 18 /* ble.PM_Mux_Extra_Status1_BLE_Payload.ERG_MACHINE_TYPE */)
            parsed.ergMachineType = data.getUint8(18 /* ble.PM_Mux_Extra_Status1_BLE_Payload.ERG_MACHINE_TYPE */);
        else if (data.byteLength == 17 /* ble.PM_Extra_Status1_BLE_Payload.BLE_PAYLOAD_SIZE */)
            parsed.ergMachineType = data.getUint8(16 /* ble.PM_Extra_Status1_BLE_Payload.ERG_MACHINE_TYPE */);
        if (JSON.stringify(this.rowingAdditionalStatus1) !== JSON.stringify(parsed)) {
            this.rowingAdditionalStatus1Event.pub(parsed);
            this._rowingAdditionalStatus1 = parsed;
        }
    }
    /**
     *
     * @param data
     */
    handleRowingAdditionalStatus2(data) {
        var parsed;
        if (data.byteLength == 20 /* ble.PM_Extra_Status2_BLE_Payload.BLE_PAYLOAD_SIZE */) {
            parsed = {
                elapsedTime: utils.getUint24(data, 0 /* ble.PM_Extra_Status2_BLE_Payload.ELAPSED_TIME_LO */) * 10, //in mili seconds
                intervalCount: data.getUint8(3 /* ble.PM_Extra_Status2_BLE_Payload.INTERVAL_COUNT */),
                averagePower: data.getUint16(4 /* ble.PM_Extra_Status2_BLE_Payload.AVG_POWER_LO */, true),
                totalCalories: data.getUint16(6 /* ble.PM_Extra_Status2_BLE_Payload.TOTAL_CALORIES_LO */, true),
                splitAveragePace: this.calcPace(data.getUint8(8 /* ble.PM_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_PACE_LO */), data.getUint8(9 /* ble.PM_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_PACE_HI */)), // ms,
                splitAveragePower: data.getUint16(10 /* ble.PM_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_POWER_LO */, true), //watt
                splitAverageCalories: data.getUint16(12 /* ble.PM_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_CALORIES_LO */, true), // cal/hour
                lastSplitTime: utils.getUint24(data, 14 /* ble.PM_Extra_Status2_BLE_Payload.LAST_SPLIT_TIME_LO */) * 100, //24 bit, 0.1 sec lsb -> ms
                lastSplitDistance: utils.getUint24(data, 17 /* ble.PM_Extra_Status2_BLE_Payload.LAST_SPLIT_DISTANCE_LO */)
            };
        }
        else {
            parsed = {
                elapsedTime: utils.getUint24(data, 0 /* ble.PM_Mux_Extra_Status2_BLE_Payload.ELAPSED_TIME_LO */) * 10, //in mili seconds
                intervalCount: data.getUint8(3 /* ble.PM_Mux_Extra_Status2_BLE_Payload.INTERVAL_COUNT */),
                averagePower: null,
                totalCalories: data.getUint16(4 /* ble.PM_Mux_Extra_Status2_BLE_Payload.TOTAL_CALORIES_LO */, true),
                splitAveragePace: this.calcPace(data.getUint8(6 /* ble.PM_Mux_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_PACE_LO */), data.getUint8(7 /* ble.PM_Mux_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_PACE_HI */)), //ms,
                splitAveragePower: data.getUint16(8 /* ble.PM_Mux_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_POWER_LO */, true), //watt
                splitAverageCalories: data.getUint16(10 /* ble.PM_Mux_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_CALORIES_LO */, true), // cal/hour
                lastSplitTime: utils.getUint24(data, 12 /* ble.PM_Mux_Extra_Status2_BLE_Payload.LAST_SPLIT_TIME_LO */) * 100, //24 bit, 0.1 sec lsb -> ms
                lastSplitDistance: utils.getUint24(data, 15 /* ble.PM_Mux_Extra_Status2_BLE_Payload.LAST_SPLIT_DISTANCE_LO */)
            };
        }
        if (JSON.stringify(this.rowingAdditionalStatus2) !== JSON.stringify(parsed)) {
            this.rowingAdditionalStatus2Event.pub(parsed);
            this._rowingAdditionalStatus2 = parsed;
        }
    }
    /**
     *
     * @param data
     */
    handleRowingStrokeData(data) {
        var parsed;
        if (data.byteLength == 20 /* ble.PM_Stroke_Data_BLE_Payload.BLE_PAYLOAD_SIZE */) {
            parsed = {
                elapsedTime: utils.getUint24(data, 0 /* ble.PM_Stroke_Data_BLE_Payload.ELAPSED_TIME_LO */) * 10, //in mili seconds
                distance: utils.getUint24(data, 3 /* ble.PM_Stroke_Data_BLE_Payload.DISTANCE_LO */) / 10, //meter
                driveLength: data.getUint8(6 /* ble.PM_Stroke_Data_BLE_Payload.DRIVE_LENGTH */) / 100, //meters
                driveTime: data.getUint8(7 /* ble.PM_Stroke_Data_BLE_Payload.DRIVE_TIME */) * 10, //ms
                strokeRecoveryTime: (data.getUint8(8 /* ble.PM_Stroke_Data_BLE_Payload.STROKE_RECOVERY_TIME_LO */) + data.getUint8(9 /* ble.PM_Stroke_Data_BLE_Payload.STROKE_RECOVERY_TIME_HI */) * 256) * 10, //ms
                strokeDistance: (data.getUint8(10 /* ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_DISTANCE_LO */) + data.getUint8(11 /* ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_DISTANCE_HI */) * 256) / 100, //meter
                peakDriveForce: data.getUint16(12 /* ble.PM_Stroke_Data_BLE_Payload.PEAK_DRIVE_FORCE_LO */, true) / 10, //lbs
                averageDriveForce: data.getUint16(14 /* ble.PM_Stroke_Data_BLE_Payload.AVG_DRIVE_FORCE_LO */, true) / 10, //lbs
                workPerStroke: data.getUint16(16 /* ble.PM_Stroke_Data_BLE_Payload.WORK_PER_STROKE_LO */, true) / 10, //jouls
                strokeCount: data.getUint8(18 /* ble.PM_Stroke_Data_BLE_Payload.STROKE_COUNT_LO */) + data.getUint8(19 /* ble.PM_Stroke_Data_BLE_Payload.STROKE_COUNT_HI */) * 256 //PM bug: LSB and MSB are swapped
            };
        }
        else {
            parsed = {
                elapsedTime: utils.getUint24(data, 0 /* ble.PM_Mux_Stroke_Data_BLE_Payload.ELAPSED_TIME_LO */) * 10, //in mili seconds
                distance: utils.getUint24(data, 3 /* ble.PM_Mux_Stroke_Data_BLE_Payload.DISTANCE_LO */) / 10, //meter
                driveLength: data.getUint8(6 /* ble.PM_Mux_Stroke_Data_BLE_Payload.DRIVE_LENGTH */) / 100, //meters
                driveTime: data.getUint8(7 /* ble.PM_Mux_Stroke_Data_BLE_Payload.DRIVE_TIME */) * 10, //ms
                strokeRecoveryTime: data.getUint16(8 /* ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_RECOVERY_TIME_LO */, true) * 10, //ms
                strokeDistance: (data.getUint8(10 /* ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_DISTANCE_LO */) + data.getUint8(11 /* ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_DISTANCE_HI */) * 256) / 100, //meter
                peakDriveForce: data.getUint16(12 /* ble.PM_Mux_Stroke_Data_BLE_Payload.PEAK_DRIVE_FORCE_LO */, true) / 10, //lbs
                averageDriveForce: data.getUint16(14 /* ble.PM_Mux_Stroke_Data_BLE_Payload.AVG_DRIVE_FORCE_LO */, true) / 10, //lbs
                workPerStroke: null,
                strokeCount: data.getUint8(16 /* ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_COUNT_LO */) + data.getUint8(17 /* ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_COUNT_HI */) * 256 //PM bug: LSB and MSB are swapped
            };
        }
        if (JSON.stringify(this.rowingStrokeData) !== JSON.stringify(parsed)) {
            this.rowingStrokeDataEvent.pub(parsed);
            this._rowingStrokeData = parsed;
        }
    }
    /**
     *
     * @param data
     */
    handleRowingAdditionalStrokeData(data) {
        var parsed = {
            elapsedTime: utils.getUint24(data, 0 /* ble.PM_Extra_Stroke_Data_BLE_Payload.ELAPSED_TIME_LO */) * 10, //in mili seconds
            strokePower: data.getUint8(3 /* ble.PM_Extra_Stroke_Data_BLE_Payload.STROKE_POWER_LO */) + data.getUint8(4 /* ble.PM_Extra_Stroke_Data_BLE_Payload.STROKE_POWER_HI */) * 256, //watts
            strokeCalories: data.getUint16(5 /* ble.PM_Extra_Stroke_Data_BLE_Payload.STROKE_CALORIES_LO */, true), //cal/hr
            strokeCount: data.getUint8(7 /* ble.PM_Extra_Stroke_Data_BLE_Payload.STROKE_COUNT_LO */) + data.getUint8(8 /* ble.PM_Extra_Stroke_Data_BLE_Payload.STROKE_COUNT_HI */) * 256, //PM bug: LSB and MSB are swapped
            projectedWorkTime: utils.getUint24(data, 9 /* ble.PM_Extra_Stroke_Data_BLE_Payload.PROJ_WORK_TIME_LO */) * 1000, //ms
            projectedWorkDistance: utils.getUint24(data, 12 /* ble.PM_Extra_Stroke_Data_BLE_Payload.PROJ_WORK_DIST_LO */), //meter
            workPerStroke: null //filled when multiplexed is true
        };
        if (data.byteLength > 16 /* ble.PM_Mux_Extra_Stroke_Data_BLE_Payload.WORK_PER_STROKE_HI */)
            parsed.workPerStroke = data.getUint16(15 /* ble.PM_Mux_Extra_Stroke_Data_BLE_Payload.WORK_PER_STROKE_LO */, true) / 10; //0.1 Joules -> Joules
        if (JSON.stringify(this.rowingAdditionalStrokeData) !== JSON.stringify(parsed)) {
            this.rowingAdditionalStrokeDataEvent.pub(parsed);
            this._rowingAdditionalStrokeData = parsed;
        }
    }
    /**
     *
     * @param data
     */
    handleRowingSplitIntervalData(data) {
        var parsed = {
            elapsedTime: utils.getUint24(data, 0 /* ble.PM_Split_Interval_Data_BLE_Payload.ELAPSED_TIME_LO */) * 10, //in mili seconds
            distance: utils.getUint24(data, 3 /* ble.PM_Split_Interval_Data_BLE_Payload.DISTANCE_LO */) / 10, //meters
            intervalTime: utils.getUint24(data, 6 /* ble.PM_Split_Interval_Data_BLE_Payload.SPLIT_TIME_LO */) * 100,
            intervalDistance: utils.getUint24(data, 9 /* ble.PM_Split_Interval_Data_BLE_Payload.SPLIT_DISTANCE_LO */),
            intervalRestTime: data.getUint16(12 /* ble.PM_Split_Interval_Data_BLE_Payload.REST_TIME_LO */, true) * 1000,
            intervalRestDistance: data.getUint16(14 /* ble.PM_Split_Interval_Data_BLE_Payload.REST_DISTANCE_LO */, true), //meter
            intervalType: data.getUint8(16 /* ble.PM_Split_Interval_Data_BLE_Payload.TYPE */),
            intervalNumber: data.getUint8(17 /* ble.PM_Split_Interval_Data_BLE_Payload.INT_NUMBER */),
        };
        if (JSON.stringify(this.rowingSplitIntervalData) !== JSON.stringify(parsed)) {
            this.rowingSplitIntervalDataEvent.pub(parsed);
            this._rowingSplitIntervalData = parsed;
        }
    }
    /**
     *
     * @param data
     */
    handleRowingAdditionalSplitIntervalData(data) {
        var parsed = {
            elapsedTime: utils.getUint24(data, 0 /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.ELAPSED_TIME_LO */) * 10, //in mili seconds
            intervalAverageStrokeRate: data.getUint8(3 /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.STROKE_RATE */),
            intervalWorkHeartrate: data.getUint8(4 /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.WORK_HR */),
            intervalRestHeartrate: data.getUint8(5 /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.REST_HR */),
            intervalAveragePace: data.getUint16(6 /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.AVG_PACE_LO */, true) * 100, //0.1 sec lsb -> ms
            intervalTotalCalories: data.getUint16(8 /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.CALORIES_LO */, true),
            intervalAverageCalories: data.getUint16(10 /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.AVG_CALORIES_LO */, true),
            intervalSpeed: data.getUint16(12 /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.SPEED_LO */, true) / 1000, //m/s
            intervalPower: data.getUint16(14 /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.POWER_LO */, true),
            splitAverageDragFactor: data.getUint8(16 /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.AVG_DRAG_FACTOR */),
            intervalNumber: data.getUint8(17 /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.INT_NUMBER */),
            ergMachineType: null
        };
        if (data.byteLength > 18 /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.ERG_MACHINE_TYPE */)
            parsed.ergMachineType = data.getUint8(18 /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.ERG_MACHINE_TYPE */);
        if (JSON.stringify(this.rowingAdditionalSplitIntervalData) !== JSON.stringify(parsed)) {
            this.rowingAdditionalSplitIntervalDataEvent.pub(parsed);
            this._rowingAdditionalSplitIntervalData = parsed;
        }
    }
    /**
     *
     * @param data
     */
    handleWorkoutSummaryData(data) {
        var parsed = {
            logEntryDate: data.getUint16(0 /* ble.PM_Workout_Summary_Data_BLE_Payload.LOG_DATE_LO */, true),
            logEntryTime: data.getUint16(2 /* ble.PM_Workout_Summary_Data_BLE_Payload.LOG_TIME_LO */, true),
            elapsedTime: utils.getUint24(data, 4 /* ble.PM_Workout_Summary_Data_BLE_Payload.ELAPSED_TIME_LO */) * 10,
            distance: utils.getUint24(data, 7 /* ble.PM_Workout_Summary_Data_BLE_Payload.DISTANCE_LO */) / 10,
            averageStrokeRate: data.getUint8(10 /* ble.PM_Workout_Summary_Data_BLE_Payload.AVG_SPM */),
            endingHeartrate: data.getUint8(11 /* ble.PM_Workout_Summary_Data_BLE_Payload.END_HR */),
            averageHeartrate: data.getUint8(12 /* ble.PM_Workout_Summary_Data_BLE_Payload.AVG_HR */),
            minHeartrate: data.getUint8(13 /* ble.PM_Workout_Summary_Data_BLE_Payload.MIN_HR */),
            maxHeartrate: data.getUint8(14 /* ble.PM_Workout_Summary_Data_BLE_Payload.MAX_HR */),
            dragFactorAverage: data.getUint8(15 /* ble.PM_Workout_Summary_Data_BLE_Payload.AVG_DRAG_FACTOR */),
            recoveryHeartRate: data.getUint8(16 /* ble.PM_Workout_Summary_Data_BLE_Payload.RECOVERY_HR */),
            workoutType: data.getUint8(17 /* ble.PM_Workout_Summary_Data_BLE_Payload.WORKOUT_TYPE */),
            averagePace: null
        };
        if (data.byteLength == 20 /* ble.PM_Workout_Summary_Data_BLE_Payload.BLE_PAYLOAD_SIZE */) {
            parsed.averagePace = data.getUint16(18 /* ble.PM_Workout_Summary_Data_BLE_Payload.AVG_PACE_LO */, true) * 100; //0.1 sec lsb -> ms
        }
        if (JSON.stringify(this.workoutSummaryData) !== JSON.stringify(parsed)) {
            this.workoutSummaryDataEvent.pub(parsed);
            this._workoutSummaryData = parsed;
        }
    }
    /**
     *
     * @param data
     */
    handleAdditionalWorkoutSummaryData(data) {
        var parsed;
        if (data.byteLength == 19 /* ble.PM_Extra_Workout_Summary_Data_BLE_Payload.DATA_BLE_PAYLOAD_SIZE */) {
            parsed = {
                logEntryDate: data.getUint16(0 /* ble.PM_Extra_Workout_Summary_Data_BLE_Payload.LOG_DATE_LO */, true),
                logEntryTime: data.getUint16(2 /* ble.PM_Extra_Workout_Summary_Data_BLE_Payload.LOG_TIME_LO */, true),
                intervalType: data.getUint8(4 /* ble.PM_Extra_Workout_Summary_Data_BLE_Payload.SPLIT_INT_TYPE */),
                intervalSize: data.getUint16(5 /* ble.PM_Extra_Workout_Summary_Data_BLE_Payload.SPLIT_INT_SIZE_LO */, true), //meters or seconds
                intervalCount: data.getUint8(7 /* ble.PM_Extra_Workout_Summary_Data_BLE_Payload.SPLIT_INT_COUNT */),
                totalCalories: data.getUint16(8 /* ble.PM_Extra_Workout_Summary_Data_BLE_Payload.WORK_CALORIES_LO */, true),
                watts: data.getUint16(10 /* ble.PM_Extra_Workout_Summary_Data_BLE_Payload.WATTS_LO */, true),
                totalRestDistance: utils.getUint24(data, 12 /* ble.PM_Extra_Workout_Summary_Data_BLE_Payload.TOTAL_REST_DISTANCE_LO */),
                intervalRestTime: data.getUint16(15 /* ble.PM_Extra_Workout_Summary_Data_BLE_Payload.INTERVAL_REST_TIME_LO */, true),
                averageCalories: data.getUint16(17 /* ble.PM_Extra_Workout_Summary_Data_BLE_Payload.AVG_CALORIES_LO */, true)
            };
        }
        else {
            parsed = {
                logEntryDate: data.getUint16(0 /* ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.LOG_DATE_LO */, true),
                logEntryTime: data.getUint16(2 /* ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.LOG_TIME_LO */, true),
                intervalType: null,
                intervalSize: data.getUint16(4 /* ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.SPLIT_INT_SIZE_LO */, true), //meters or seconds
                intervalCount: data.getUint8(6 /* ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.SPLIT_INT_COUNT */),
                totalCalories: data.getUint16(7 /* ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.WORK_CALORIES_LO */, true),
                watts: data.getUint16(9 /* ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.WATTS_LO */, true),
                totalRestDistance: utils.getUint24(data, 11 /* ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.TOTAL_REST_DISTANCE_LO */),
                intervalRestTime: data.getUint16(14 /* ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.INTERVAL_REST_TIME_LO */, true),
                averageCalories: data.getUint16(16 /* ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.AVG_CALORIES_LO */, true)
            };
        }
        if (JSON.stringify(this.additionalWorkoutSummaryData) !== JSON.stringify(parsed)) {
            this.additionalWorkoutSummaryDataEvent.pub(parsed);
            this._additionalWorkoutSummaryData = parsed;
        }
    }
    /**
     *
     * @param data
     */
    handleAdditionalWorkoutSummaryData2(data) {
        var gameIdentifier = data.getUint8(6 /* ble.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload.GAME_ID */);
        var parsed = {
            logEntryDate: data.getUint16(0 /* ble.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload.LOG_DATE_LO */, true),
            logEntryTime: data.getUint16(2 /* ble.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload.LOG_TIME_LO */, true),
            averagePace: data.getUint16(4 /* ble.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload.AVG_PACE_LO */, true) * 100, //0.1 sec lsb -> ms
            gameIdentifier: gameIdentifier,
            gameId: gameIdentifier & 0x0F, //lower nibble
            workoutVerified: (gameIdentifier & 0xF0) >> 4, //upper nibble
            gameScore: data.getUint16(7 /* ble.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload.GAME_SCORE_LO */, true),
            ergMachineType: data.getUint8(9 /* ble.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload.MACHINE_TYPE */),
        };
        if (JSON.stringify(this.additionalWorkoutSummaryData2) !== JSON.stringify(parsed)) {
            this.additionalWorkoutSummaryData2Event.pub(parsed);
            this._additionalWorkoutSummaryData2 = parsed;
        }
    }
    /**
     *
     * @param data
     */
    handleHeartRateBeltInformation(data) {
        var parsed = {
            manufacturerId: data.getUint8(0 /* ble.PM_Heart_Rate_Belt_Info_BLE_Payload.MANUFACTURER_ID */),
            deviceType: data.getUint8(1 /* ble.PM_Heart_Rate_Belt_Info_BLE_Payload.DEVICE_TYPE */),
            beltId: data.getUint32(2 /* ble.PM_Heart_Rate_Belt_Info_BLE_Payload.BELT_ID_LO */, true),
        };
        if (JSON.stringify(this.heartRateBeltInformation) !== JSON.stringify(parsed)) {
            this.heartRateBeltInformationEvent.pub(parsed);
            this._heartRateBeltInformation = parsed;
        }
    }
    /**
     *
     * @internal
     */
    deviceConnected() {
        this.debugInfo("readServices success");
        this.debugInfo('Status: notifications are activated');
        //handle to the notification
        this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.servicesFound);
        //first enable all notifications and wait till they are active
        //and then set the connection state to ready           
        this.handleCSafeNotifications().then(() => {
            return this.enableDisableNotification();
        }).then(() => {
            //fix problem of notifications not completaly ready yet
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.readyForCommunication);
        }).catch(this.handleError);
        //allways connect to csafe
    }
    handleCSafeNotifications() {
        this.traceInfo("enable notifications csafe");
        return this.enableNotification(ble.PMCONTROL_SERVICE, ble.RECEIVE_FROM_PM_CHARACTERISIC, (data) => {
            var dataView = new DataView(data);
            this.handeReceivedDriverData(dataView);
        }).catch(this.getErrorHandlerFunc(""));
    }
    /**
     *
     * @param data
     */
    handleDataCallbackMulti(data) {
        //this.debugInfo("multi data received: " + evothings.util.typedArrayToHexString(data));
        var ar = new DataView(data);
        var dataType = ar.getUint8(0);
        ar = new DataView(data, 1);
        switch (dataType) {
            case 49 /* ble.PM_Multiplexed_Info_Type_ID.ROWING_GENERAL_STATUS */: {
                if (this.rowingGeneralStatusEvent.count > 0)
                    this.handleRowingGeneralStatus(ar);
                break;
            }
            case 50 /* ble.PM_Multiplexed_Info_Type_ID.ROWING_ADDITIONAL_STATUS1 */: {
                if (this.rowingAdditionalStatus1Event.count > 0)
                    this.handleRowingAdditionalStatus1(ar);
                break;
            }
            case 51 /* ble.PM_Multiplexed_Info_Type_ID.ROWING_ADDITIONAL_STATUS2 */: {
                if (this.rowingAdditionalStatus2Event.count > 0)
                    this.handleRowingAdditionalStatus2(ar);
                break;
            }
            case 53 /* ble.PM_Multiplexed_Info_Type_ID.STROKE_DATA_STATUS */: {
                if (this.rowingStrokeDataEvent.count > 0)
                    this.handleRowingStrokeData(ar);
                break;
            }
            case 54 /* ble.PM_Multiplexed_Info_Type_ID.EXTRA_STROKE_DATA_STATUS */: {
                if (this.rowingAdditionalStrokeDataEvent.count > 0)
                    this.handleRowingAdditionalStrokeData(ar);
                break;
            }
            case 55 /* ble.PM_Multiplexed_Info_Type_ID.SPLIT_INTERVAL_STATUS */: {
                if (this.rowingSplitIntervalDataEvent.count > 0)
                    this.handleRowingSplitIntervalData(ar);
                break;
            }
            case 56 /* ble.PM_Multiplexed_Info_Type_ID.EXTRA_SPLIT_INTERVAL_STATUS */: {
                if (this.rowingAdditionalSplitIntervalDataEvent.count > 0)
                    this.handleRowingAdditionalSplitIntervalData(ar);
                break;
            }
            case 57 /* ble.PM_Multiplexed_Info_Type_ID.WORKOUT_SUMMARY_STATUS */: {
                if (this.workoutSummaryDataEvent.count > 0)
                    this.handleWorkoutSummaryData(ar);
                break;
            }
            case 58 /* ble.PM_Multiplexed_Info_Type_ID.EXTRA_WORKOUT_SUMMARY_STATUS1 */: {
                if (this.additionalWorkoutSummaryDataEvent.count > 0)
                    this.handleAdditionalWorkoutSummaryData(ar);
                break;
            }
            case 59 /* ble.PM_Multiplexed_Info_Type_ID.HEART_RATE_BELT_INFO_STATUS */: {
                if (this.heartRateBeltInformationEvent.count > 0)
                    this.handleHeartRateBeltInformation(ar);
                break;
            }
            case 60 /* ble.PM_Multiplexed_Info_Type_ID.EXTRA_WORKOUT_SUMMARY_STATUS2 */: {
                if (this.additionalWorkoutSummaryData2Event.count > 0)
                    this.handleAdditionalWorkoutSummaryData2(ar);
                break;
            }
        }
    }
    ;
    /**
     *
     * @param data
     * @param func
     */
    handleDataCallback(data, func) {
        //this.debugInfo("data received: " + evothings.util.typedArrayToHexString(data));
        var ar = new DataView(data);
        //call the function within the scope of the object
        func.apply(this, [ar]);
    }
    driver_write(data) {
        return this.driver.writeCharacteristic(ble.PMCONTROL_SERVICE, ble.TRANSMIT_TO_PM_CHARACTERISIC, data);
    }
    getPacketSize() {
        return ble.PACKET_SIZE;
    }
}
exports.PerformanceMonitorBle = PerformanceMonitorBle;
