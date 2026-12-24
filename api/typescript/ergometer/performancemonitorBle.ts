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
import * as bleCentral from "./ble/DriverBleCentral.js";
import * as utils from "./utils.js";
import { PowerCurveSource, SampleRate, StrokeState, WorkoutDurationType, type AdditionalWorkoutSummaryData, type AdditionalWorkoutSummaryData2, type HeartRateBeltInformation, type RowingAdditionalSplitIntervalData, type RowingAdditionalStatus1, type RowingAdditionalStatus2, type RowingAdditionalStrokeData, type RowingGeneralStatus, type RowingSplitIntervalData, type RowingStrokeData, type WorkoutSummaryData } from "./typedefinitions.js";
import { PerformanceMonitorBase } from "./performancemonitorBase.js";
import { LogLevel, MonitorConnectionState, type ErrorHandler } from "./monitorBase.js";

export interface RowingGeneralStatusEvent extends pubSub.ISubscription {
    (data : RowingGeneralStatus) : void;
}
export interface RowingAdditionalStatus1Event extends pubSub.ISubscription {
    (data : RowingAdditionalStatus1) : void;
}
export interface RowingAdditionalStatus2Event extends pubSub.ISubscription {
    (data : RowingAdditionalStatus2) : void;
}
export interface RowingStrokeDataEvent extends pubSub.ISubscription {
    (data : RowingStrokeData) : void;
}
export interface RowingAdditionalStrokeDataEvent extends pubSub.ISubscription {
    (data : RowingAdditionalStrokeData) : void;
}
export interface RowingSplitIntervalDataEvent extends pubSub.ISubscription {
    (data : RowingSplitIntervalData) : void;
}
export interface RowingAdditionalSplitIntervalDataEvent extends pubSub.ISubscription {
    (data : RowingAdditionalSplitIntervalData) : void;
}
export interface WorkoutSummaryDataEvent extends pubSub.ISubscription {
    (data : WorkoutSummaryData) : void;
}
export interface AdditionalWorkoutSummaryDataEvent extends pubSub.ISubscription {
    (data : AdditionalWorkoutSummaryData) : void;
}
export interface AdditionalWorkoutSummaryData2Event extends pubSub.ISubscription {
    (data : AdditionalWorkoutSummaryData2) : void;
}
export interface HeartRateBeltInformationEvent extends pubSub.ISubscription {
    (data : HeartRateBeltInformation) : void;
}




export interface DeviceInfo {
    //values filled when the device is found

    connected : boolean;
    name : string;
    address : string;
    quality : number;
    //values filed when the device is connected:
    serial? : string;
    hardwareRevision? : string;
    firmwareRevision? : string;
    manufacturer? : string;
    /** @internal */
    _internalDevice : ble.IDevice; //for internal usage when you use this I can not guarantee compatibility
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
export class PerformanceMonitorBle extends PerformanceMonitorBase {

    private _driver: ble.IDriver;
    private _recordingDriver : ble.RecordingDriver;
    private _replayDriver : ble.ReplayDriver;
    
    //ergomter data events
    private _rowingGeneralStatusEvent: pubSub.Event<RowingGeneralStatusEvent>;
    private _rowingAdditionalStatus1Event: pubSub.Event<RowingAdditionalStatus1Event>;
    private _rowingAdditionalStatus2Event: pubSub.Event<RowingAdditionalStatus2Event>;
    private _rowingStrokeDataEvent: pubSub.Event<RowingStrokeDataEvent>;
    private _rowingAdditionalStrokeDataEvent: pubSub.Event<RowingAdditionalStrokeDataEvent>;
    private _rowingSplitIntervalDataEvent: pubSub.Event<RowingSplitIntervalDataEvent>;
    private _rowingAdditionalSplitIntervalDataEvent: pubSub.Event<RowingAdditionalSplitIntervalDataEvent>;
    private _workoutSummaryDataEvent: pubSub.Event<WorkoutSummaryDataEvent>;
    private _additionalWorkoutSummaryDataEvent: pubSub.Event<AdditionalWorkoutSummaryDataEvent>;
    private _additionalWorkoutSummaryData2Event: pubSub.Event<AdditionalWorkoutSummaryData2Event>;
    private _heartRateBeltInformationEvent: pubSub.Event<HeartRateBeltInformationEvent>;
    
    
    private _deviceInfo : DeviceInfo;

    private _rowingGeneralStatus : RowingGeneralStatus;
    private _rowingAdditionalStatus1 : RowingAdditionalStatus1;
    private _rowingAdditionalStatus2 : RowingAdditionalStatus2;
    private _rowingStrokeData : RowingStrokeData;
    private _rowingAdditionalStrokeData : RowingAdditionalStrokeData;
    private _rowingSplitIntervalData : RowingSplitIntervalData;
    private _rowingAdditionalSplitIntervalData : RowingAdditionalSplitIntervalData;
    private _workoutSummaryData : WorkoutSummaryData;
    private _additionalWorkoutSummaryData : AdditionalWorkoutSummaryData;
    private _additionalWorkoutSummaryData2 : AdditionalWorkoutSummaryData2;
    private _heartRateBeltInformation : HeartRateBeltInformation;
    
    private _devices : DeviceInfo[] =[];
    private _multiplex : boolean = false;
    private _sampleRate : SampleRate = SampleRate.rate500ms;
    //disabled the auto reconnect, because it reconnects while the connection on the device is switched off
    //this causes some strange state on the device which breaks communcation after reconnecting
    private _autoReConnect : boolean = false;
    private _generalStatusEventAttachedByPowerCurve =false;
    private _powerCurveSource : PowerCurveSource = PowerCurveSource.ble;
    //true when the force curve characteristic could not be enabled on this connection, then csafe is used
    private _forceCurveCharacteristicFailed = false;
    private _forceCurveMultiplexLogged = false;
    //the force curve which is being received over the force curve characteristic
    private _forceCurve : number[] = [];
    private _forceCurveNotificationCount = 0; //0 when no curve is being received
    private _forceCurveNotificationsReceived = 0;
    private _forceCurveLastSequence = 0;
    private _forceCurveLastTime = 0;

    private _recording : boolean =false;

    protected get recordingDriver():ble.RecordingDriver {
        if (!this._recordingDriver) {
            this._recordingDriver= new ble.RecordingDriver(this,this._driver)
        }
        return this._recordingDriver;
    }
    public set driver(value:ble.IDriver) {
        
        this._driver = value;
        
    }
    public get recording():boolean {
        return this._recording;
    }

    public set recording(value:boolean) {
        this._recording = value;
        if (value) this.recordingDriver.startRecording();
    }
    get replayDriver():ble.ReplayDriver {
        if (!this._replayDriver)
            this._replayDriver = new ble.ReplayDriver(this,this._driver);
        return this._replayDriver;
    }
    get replaying():boolean {
        return this.replayDriver.playing;
    }

    public replay(events : ble.IRecordingItem[]) {
        this.replayDriver.replay(events);
    }
    set replaying(value:boolean) {
        this.replayDriver.playing=value;
    }

    public get recordingEvents() : ble.IRecordingItem[] {
        return this.recordingDriver.events;
    }
    public set recordingEvents(value : ble.IRecordingItem[])  {
       this.recordingDriver.events=value;
    }
    public get driver():ble.IDriver {
        if (this.recording) {
            return this.recordingDriver;
        }
        else if (this.replaying)
            return this.replayDriver
        else return this._driver;
    }

    /**
     * when the connection is lost re-connect
     * @returns {boolean}
     */
    get autoReConnect():boolean {
        return this._autoReConnect;
    }

    /**
     *
     * when the connection is lost re-connect
     * @param value
     */
    set autoReConnect(value:boolean) {
        this._autoReConnect = value;
    }

    /**
     * On some android phones you can connect to a limited number of events. Use the multiplex property to overcome
     * this problem. When the multi plex mode is switched on the data send to the device can be a a bit different, see
     * the documentation in the properties You must set the multi plex property before connecting
     *
     * @returns {boolean}
     */
    public get multiplex():boolean {
        return this._multiplex;
    }

    /**
     * On some android phones you can connect to a limited number of events. Use the multiplex property to overcome
     * this problem. When the multi plex mode is switched on the data send to the device can be a a bit different, see
     * the documentation in the properties You must set the multi plex property before connecting
     * @param value
     */
    public set multiplex(value:boolean) {
        if (value != this._multiplex) {
            if (this.connectionState>=MonitorConnectionState.servicesFound)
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
    public get powerCurveSource():PowerCurveSource {
        return this._powerCurveSource;
    }
    public set powerCurveSource(value:PowerCurveSource) {
        if (value!==this._powerCurveSource) {
            this._powerCurveSource=value;
            this.enableDisableNotification().catch(this.getErrorHandlerFunc(""));
        }
    }

    /**
     * The source the force curve really comes from: csafe when powerCurveSource is ble but the force curve
     * characteristic can not be used (multiplex mode, or the monitor does not have it).
     */
    public get powerCurveSourceInUse():PowerCurveSource {
        return this._powerCurveSource===PowerCurveSource.ble && !this._forceCurveCharacteristicFailed && !this.multiplex ?
            PowerCurveSource.ble : PowerCurveSource.csafe;
    }

    /**
     * an array of of performance monitor devices which where found during the scan.
     * the array is sorted by connection quality (best on top)
     *
     * @returns {DeviceInfo[]}
     */
    public get devices():DeviceInfo[] {
        return this._devices;
    }

    /**
     * The values of the last rowingGeneralStatus event
     *
     * @returns {RowingGeneralStatus}
     */
    public get rowingGeneralStatus():RowingGeneralStatus {
        return this._rowingGeneralStatus;
    }

    /**
     * The values of the last rowingAdditionalStatus1 event
     * @returns {RowingAdditionalStatus1}
     */
    public get rowingAdditionalStatus1():RowingAdditionalStatus1 {
        return this._rowingAdditionalStatus1;
    }

    /**
     * The values of the last RowingAdditionalStatus2 event
     * @returns {RowingAdditionalStatus2}
     */
    public get rowingAdditionalStatus2():RowingAdditionalStatus2 {
        return this._rowingAdditionalStatus2;
    }

    /**
     *  The values of the last rowingStrokeData event
     * @returns {RowingStrokeData}
     */
    public get rowingStrokeData():RowingStrokeData {
        return this._rowingStrokeData;
    }

    /**
     * The values of the last rowingAdditionalStrokeData event
     * @returns {RowingAdditionalStrokeData}
     */
    public get rowingAdditionalStrokeData():RowingAdditionalStrokeData {
        return this._rowingAdditionalStrokeData;
    }

    /**
     * The values of the last rowingSplitIntervalData event
     * @returns {RowingSplitIntervalData}
     */
    public get rowingSplitIntervalData():RowingSplitIntervalData {
        return this._rowingSplitIntervalData;
    }

    /**
     * The values of the last rowingAdditionalSplitIntervalData event
     * @returns {RowingAdditionalSplitIntervalData}
     */
    public get rowingAdditionalSplitIntervalData():RowingAdditionalSplitIntervalData {
        return this._rowingAdditionalSplitIntervalData;
    }

    /**
     * The values of the last workoutSummaryData event
     * @returns {WorkoutSummaryData}
     */
    public get workoutSummaryData():WorkoutSummaryData {
        return this._workoutSummaryData;
    }

    /**
     * The values of the last additionalWorkoutSummaryData event
     * @returns {AdditionalWorkoutSummaryData}
     */
    public get additionalWorkoutSummaryData():AdditionalWorkoutSummaryData {
        return this._additionalWorkoutSummaryData;
    }

    /**
     * The values of the last AdditionalWorkoutSummaryData2 event
     * @returns {AdditionalWorkoutSummaryData2}
     */
    public get additionalWorkoutSummaryData2():AdditionalWorkoutSummaryData2 {
        return this._additionalWorkoutSummaryData2;
    }

    /**
     * The values of the last heartRateBeltInformation event
     * @returns {HeartRateBeltInformation}
     */
    public get heartRateBeltInformation():HeartRateBeltInformation {
        return this._heartRateBeltInformation;
    }


    /**
     * read rowingGeneralStatus data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingGeneralStatusEvent>}
     */
    public get rowingGeneralStatusEvent(): pubSub.Event<RowingGeneralStatusEvent> {
        return this._rowingGeneralStatusEvent;
    }

    /**
     * read rowingGeneralStatus1 data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingAdditionalStatus1Event>}
     */
    public get rowingAdditionalStatus1Event():pubSub.Event<RowingAdditionalStatus1Event> {
        return this._rowingAdditionalStatus1Event;
    }

    /**
     * read rowingAdditionalStatus2 data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingAdditionalStatus2Event>}
     */
    public get rowingAdditionalStatus2Event():pubSub.Event<RowingAdditionalStatus2Event> {
        return this._rowingAdditionalStatus2Event;
    }

    /**
     * read rowingStrokeData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingStrokeDataEvent>}
     */
    public get rowingStrokeDataEvent():pubSub.Event<RowingStrokeDataEvent> {
        return this._rowingStrokeDataEvent;
    }

    /**
     * read rowingAdditionalStrokeData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingAdditionalStrokeDataEvent>}
     */
    public get rowingAdditionalStrokeDataEvent():pubSub.Event<RowingAdditionalStrokeDataEvent> {
        return this._rowingAdditionalStrokeDataEvent;
    }

    /**
     * read rowingSplitIntervalDat data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingSplitIntervalDataEvent>}
     */
    public get rowingSplitIntervalDataEvent():pubSub.Event<RowingSplitIntervalDataEvent> {
        return this._rowingSplitIntervalDataEvent;
    }

    /**
     * read rowingAdditionalSplitIntervalData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingAdditionalSplitIntervalDataEvent>}
     */
    public get rowingAdditionalSplitIntervalDataEvent():pubSub.Event<RowingAdditionalSplitIntervalDataEvent> {
        return this._rowingAdditionalSplitIntervalDataEvent;
    }

    /**
     * read workoutSummaryData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<WorkoutSummaryDataEvent>}
     */
    public get workoutSummaryDataEvent():pubSub.Event<WorkoutSummaryDataEvent> {
        return this._workoutSummaryDataEvent;
    }

    /**
     * read additionalWorkoutSummaryData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<AdditionalWorkoutSummaryDataEvent>}
     */
    public get additionalWorkoutSummaryDataEvent():pubSub.Event<AdditionalWorkoutSummaryDataEvent> {
        return this._additionalWorkoutSummaryDataEvent;
    }

    /**
     * read additionalWorkoutSummaryData2 data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<AdditionalWorkoutSummaryData2Event>}
     */
    public get additionalWorkoutSummaryData2Event():pubSub.Event<AdditionalWorkoutSummaryData2Event> {
        return this._additionalWorkoutSummaryData2Event;
    }

    /**
     * read heartRateBeltInformation data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<HeartRateBeltInformationEvent>}
     */
    public get heartRateBeltInformationEvent():pubSub.Event<HeartRateBeltInformationEvent> {
        return this._heartRateBeltInformationEvent;
    }

    

    /**
     * Get device information of the connected device.
     * @returns {DeviceInfo}
     */
    public get deviceInfo():DeviceInfo {
        return this._deviceInfo;
    }

    /**
     * read the performance montitor sample rate. By default this is 500 ms
     * @returns {number}
     */
    public get sampleRate():SampleRate {
        return this._sampleRate;
    }

    /**
     * Change the performance monitor sample rate.
     * @param value
     */
    public set sampleRate(value:SampleRate) {
        if (value != this._sampleRate) {
            var dataView = new DataView(new ArrayBuffer(1));
            dataView.setUint8(0, value);
            this.driver.writeCharacteristic(ble.PMROWING_SERVICE, ble.ROWING_STATUS_SAMPLE_RATE_CHARACTERISIC, dataView)
                .then(
                    ()=> {
                        this._sampleRate = value;
                    },
                    this.getErrorHandlerFunc("Can not set sample rate"));
        }
    }

    /**
     * disconnect the current connected device
     */
    public disconnect() {
        if (this.connectionState>=MonitorConnectionState.deviceReady)  {
            this.driver.disconnect();
            this.changeConnectionState(MonitorConnectionState.deviceReady)
        }
    }

    protected clearAllBuffers() {
        super.clearAllBuffers(); //also clear the waiting csafe buffers and send queue
        this.clearRegisterdGuids();
        this._forceCurveCharacteristicFailed=false;
        this._forceCurveNotificationCount=0;
   
    }

    /**
     *
     */
    protected enableMultiplexNotification() :Promise<void> {
        //enableNotification only enables once, the registration is cleared on (re)connect
        return this.enableNotification(ble.PMROWING_SERVICE,ble.MULTIPLEXED_INFO_CHARACTERISIC,
                (data:ArrayBuffer) => { this.handleDataCallbackMulti(data);})
                .catch( this.getErrorHandlerFunc("Can not enable multiplex"));
    }

    /**
     *
     */
    protected disableMultiPlexNotification() :Promise<void> {
        //disableNotification only disables when it is enabled
        return this.disableNotification(ble.PMROWING_SERVICE,ble.MULTIPLEXED_INFO_CHARACTERISIC)
              .catch( this.getErrorHandlerFunc("can not disable multiplex"));      
    }
    private _registeredGuids  = {};

    protected clearRegisterdGuids() {
       this._registeredGuids ={}; 
      
    }
    protected enableNotification(serviceUIID : string,characteristicUUID:string, receive:(data:ArrayBuffer) =>void) : Promise<void> {
        if (this._registeredGuids[characteristicUUID]===1) return Promise.resolve();
        this._registeredGuids[characteristicUUID]=1;
        return this.driver.enableNotification(serviceUIID,characteristicUUID,receive);
    }
    protected disableNotification(serviceUIID : string,characteristicUUID:string) : Promise<void> {
        if (this._registeredGuids[characteristicUUID]===1) {
            this._registeredGuids[characteristicUUID]=0;
            return this.driver.disableNotification(serviceUIID, characteristicUUID);
        }
        return Promise.resolve();
    }

    /**
     *
     */
    protected enableDisableNotification() : Promise<void> {
        super.enableDisableNotification();
        var promises : Promise<void>[] =[];
        var enableMultiPlex=false;
         
        if (this.connectionState>=MonitorConnectionState.servicesFound) {
            if (this.rowingGeneralStatusEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex=true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE,ble.ROWING_STATUS_CHARACTERISIC,
                        (data:ArrayBuffer) => {
                            this.handleDataCallback(data, this.handleRowingGeneralStatus);
                        }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex) promises.push(this.disableNotification(ble.PMROWING_SERVICE,ble.ROWING_STATUS_CHARACTERISIC)
                    .catch(this.getErrorHandlerFunc("")));
            }

            if (this.rowingAdditionalStatus1Event.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex=true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE,ble.EXTRA_STATUS1_CHARACTERISIC,
                        (data:ArrayBuffer) => {
                            this.handleDataCallback(data, this.handleRowingAdditionalStatus1);
                        }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex) 
                 promises.push(this.disableNotification(ble.PMROWING_SERVICE,ble.EXTRA_STATUS1_CHARACTERISIC)
                   .catch(this.getErrorHandlerFunc("")));
            }

            if (this.rowingAdditionalStatus2Event.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex=true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE,ble.EXTRA_STATUS2_CHARACTERISIC,
                        (data:ArrayBuffer) => {
                            this.handleDataCallback(data, this.handleRowingAdditionalStatus2);
                        }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex) 
                 promises.push(this.disableNotification(ble.PMROWING_SERVICE,ble.EXTRA_STATUS2_CHARACTERISIC)
                    .catch( this.getErrorHandlerFunc("")));
            }

            if (this.rowingStrokeDataEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex=true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE,ble.STROKE_DATA_CHARACTERISIC,
                        (data:ArrayBuffer) => {
                            this.handleDataCallback(data, this.handleRowingStrokeData);
                        }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)  promises.push(this.disableNotification(ble.PMROWING_SERVICE,ble.STROKE_DATA_CHARACTERISIC)
                    .catch( this.getErrorHandlerFunc("")));
            }

            if (this.rowingAdditionalStrokeDataEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex=true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE,ble.EXTRA_STROKE_DATA_CHARACTERISIC,
                        (data:ArrayBuffer) => {
                            this.handleDataCallback(data, this.handleRowingAdditionalStrokeData);
                        }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)  promises.push(this.disableNotification(ble.PMROWING_SERVICE,ble.EXTRA_STROKE_DATA_CHARACTERISIC)
                    .catch(this.getErrorHandlerFunc("")));
            }

            if (this.rowingSplitIntervalDataEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex=true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE,ble.SPLIT_INTERVAL_DATA_CHARACTERISIC,
                        (data:ArrayBuffer) => {
                            this.handleDataCallback(data, this.handleRowingSplitIntervalData);
                        }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex) promises.push(this.disableNotification(ble.PMROWING_SERVICE,ble.SPLIT_INTERVAL_DATA_CHARACTERISIC)
                    .catch(this.getErrorHandlerFunc("")));
            }

            if (this.rowingAdditionalSplitIntervalDataEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex=true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE,ble.EXTRA_SPLIT_INTERVAL_DATA_CHARACTERISIC,
                        (data:ArrayBuffer) => {
                            this.handleDataCallback(data, this.handleRowingAdditionalSplitIntervalData);
                        }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)  promises.push(this.disableNotification(ble.PMROWING_SERVICE,ble.EXTRA_SPLIT_INTERVAL_DATA_CHARACTERISIC)
                    .catch( this.getErrorHandlerFunc("")));
            }

            if (this.workoutSummaryDataEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex=true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE,ble.ROWING_SUMMARY_CHARACTERISIC,
                        (data:ArrayBuffer) => {
                            this.handleDataCallback(data, this.handleWorkoutSummaryData);
                        }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)  promises.push(this.disableNotification(ble.PMROWING_SERVICE,ble.ROWING_SUMMARY_CHARACTERISIC)
                    .catch(this.getErrorHandlerFunc("")));
            }

            if (this.additionalWorkoutSummaryDataEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex=true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE,ble.EXTRA_ROWING_SUMMARY_CHARACTERISIC,
                        (data:ArrayBuffer) => {
                            this.handleDataCallback(data, this.handleAdditionalWorkoutSummaryData);
                        }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex) promises.push(this.disableNotification(ble.PMROWING_SERVICE,ble.EXTRA_ROWING_SUMMARY_CHARACTERISIC )
                    .catch( this.getErrorHandlerFunc("")));
            }
            if (this.additionalWorkoutSummaryData2Event.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex=true;
                }
                //this data is only available for multi ples
            }
            

            if (this.heartRateBeltInformationEvent.count > 0) {
                if (this.multiplex) {
                    enableMultiPlex=true;
                }
                else {
                    promises.push(this.enableNotification(ble.PMROWING_SERVICE,ble.HEART_RATE_BELT_INFO_CHARACTERISIC,
                        (data:ArrayBuffer) => {
                            this.handleDataCallback(data, this.handleHeartRateBeltInformation);
                        }).catch(this.getErrorHandlerFunc("")));
                }
            }
            else {
                if (!this.multiplex)  promises.push(this.disableNotification(ble.PMROWING_SERVICE,ble.HEART_RATE_BELT_INFO_CHARACTERISIC)
                    .catch( this.getErrorHandlerFunc("")));
            }
            var useForceCurveCharacteristic = this.powerCurveEvent.count>0 && this.useForceCurveCharacteristic();
            if (this.powerCurveEvent.count>0 && !useForceCurveCharacteristic) {
                //when the status changes collect the power info
                if (!this._generalStatusEventAttachedByPowerCurve) {
                    this._generalStatusEventAttachedByPowerCurve=true;
                    this.rowingGeneralStatusEvent.sub(this,this.onPowerCurveRowingGeneralStatus);
                }

            }
            else {
                if (this._generalStatusEventAttachedByPowerCurve) {
                    this._generalStatusEventAttachedByPowerCurve=false;
                    this.rowingGeneralStatusEvent.unsub(this.onPowerCurveRowingGeneralStatus);
                }

            }
            if (useForceCurveCharacteristic)
                promises.push(this.enableForceCurveNotification());
            else promises.push(this.disableNotification(ble.PMROWING_SERVICE,ble.FORCE_CURVE_DATA_CHARACTERISIC)
                    .catch(this.getErrorHandlerFunc("")));
            if (this.multiplex && enableMultiPlex) {
                enableMultiPlex=true;
                promises.push(this.enableMultiplexNotification());
            }
            else promises.push(this.disableMultiPlexNotification());
        }
        //utils.promiseAllSync(promisses) or use a slower method
        return Promise.all(promises).then(()=>{
            return Promise.resolve()});   
    }

    protected onPowerCurveRowingGeneralStatus(data : RowingGeneralStatus) {
        if (this.logLevel>=LogLevel.trace)
           this.traceInfo('RowingGeneralStatus:'+JSON.stringify(data));

        //test to receive the power curve
        if (this.rowingGeneralStatus && this.rowingGeneralStatus.strokeState!=data.strokeState) {
           
            if (data.strokeState ==StrokeState.recoveryState) {
                //send a power curve request
                this.newCsafeBuffer()
                    .getPowerCurve({
                        onDataReceived: (curve : number[]) =>{
                            this.powerCurveEvent.pub(curve);
                            this._powerCurve=curve;
                        }
                    })
                    .send();
            }
        }

    }
    /**
     * true when the force curve is received with the force curve data characteristic instead of csafe
     */
    protected useForceCurveCharacteristic() : boolean {
        if (this._powerCurveSource!==PowerCurveSource.ble || this._forceCurveCharacteristicFailed) return false;
        if (this.multiplex) {
            //the multiplexed characteristic has no force curve
            if (!this._forceCurveMultiplexLogged) {
                this._forceCurveMultiplexLogged=true;
                this.showInfo("The force curve characteristic can not be used in multiplex mode, the force curve is read with csafe.");
            }
            return false;
        }
        return true;
    }

    protected enableForceCurveNotification() : Promise<void> {
        return this.enableNotification(ble.PMROWING_SERVICE,ble.FORCE_CURVE_DATA_CHARACTERISIC,
            (data:ArrayBuffer) => {
                this.handleDataCallback(data, this.handleForceCurveData);
            }).catch((e)=>{
                //older firmware does not have this characteristic, use csafe for this connection
                this._registeredGuids[ble.FORCE_CURVE_DATA_CHARACTERISIC]=0;
                this._forceCurveCharacteristicFailed=true;
                this.showInfo("The force curve characteristic is not available ("+e+"), the force curve is read with csafe.");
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
    protected handleForceCurveData(data:DataView) {
        if (this.logLevel>=LogLevel.trace)
            this.traceInfo("force curve data: "+utils.typedArrayToHexString(new Uint8Array(data.buffer,data.byteOffset,data.byteLength)));
        if (data.byteLength<2) return;
        var header = data.getUint8(0);
        var notificationCount = header >> 4;
        var wordCount = Math.min(header & 0x0F, Math.floor((data.byteLength-2)/2));
        var sequence = data.getUint8(1);
        var now = utils.getTime();
        if (this._forceCurveNotificationCount>0) {
            //the notifications of one curve come directly after each other. Start again when one is missing,
            //so a lost notification costs one curve. The sequence number may count the notifications or the curves.
            var sameCurve = notificationCount===this._forceCurveNotificationCount &&
                (sequence===this._forceCurveLastSequence || sequence===((this._forceCurveLastSequence+1) & 0xFF)) &&
                now-this._forceCurveLastTime<500;
            if (!sameCurve) {
                this.traceInfo("force curve: notification missing, the curve is skipped");
                this._forceCurveNotificationCount=0;
            }
        }
        if (this._forceCurveNotificationCount===0) {
            this._forceCurve=[];
            this._forceCurveNotificationCount=Math.max(notificationCount,1);
            this._forceCurveNotificationsReceived=0;
        }
        this._forceCurveLastSequence=sequence;
        this._forceCurveLastTime=now;
        this._forceCurveNotificationsReceived++;
        for (var i=0;i<wordCount;i++)
            this._forceCurve.push(data.getUint16(2+i*2,true));
        if (this._forceCurveNotificationsReceived>=this._forceCurveNotificationCount) {
            var curve = this._forceCurve;
            this._forceCurve=[];
            this._forceCurveNotificationCount=0;
            if (curve.length>0) {
                this._powerCurve=curve;
                this.powerCurveEvent.pub(curve);
            }
        }
    }

    public currentDriverIsWebBlueTooth() : boolean {
       return  this._driver instanceof ble.DriverWebBlueTooth;
    } 

    protected initDriver() {
        if (bleCentral.available()) this._driver= new bleCentral.DriverBleCentral([ble.PMDEVICE])            
        else if ((typeof bleat !== 'undefined' ) && bleat) this._driver = new ble.DriverBleat();
        else if ((typeof simpleBLE !== 'undefined' ) && simpleBLE ) this._driver = new ble.DriverSimpleBLE();
        else if (ble.hasWebBlueTooth()) this._driver= new ble.DriverWebBlueTooth(this,[ble.PMDEVICE],[ble.PMDEVICE_INFO_SERVICE,ble.PMCONTROL_SERVICE,ble.PMROWING_SERVICE]);
        else this.handleError("No suitable blue tooth driver found to connect to the ergometer. You need to load bleat on native platforms and a browser with web blue tooth capability.") ;
    }
    protected checkInitDriver() {
        if (!this._driver) this.initDriver();
        if (!this._driver) throw "No suitable blue tooth driver found to connect to the ergometer.";
    }
    /**
     *
     */
    protected initialize() {
        super.initialize();
        this._splitCommandsWhenToBigErrorMessage=true;
        this._receivePartialBuffers=true;
        /*document.addEventListener(
            'deviceready',
             ()=> {
                 evothings.scriptsLoaded(()=>{
                     this.onDeviceReady();})},
            false);   */
        this.initDriver();

        var enableDisableFunc = ()=>{this.enableDisableNotification().catch(this.handleError)};
        this._rowingGeneralStatusEvent = new pubSub.Event<RowingGeneralStatusEvent>();
        this.rowingGeneralStatusEvent.registerChangedEvent(enableDisableFunc);

        this._rowingAdditionalStatus1Event = new pubSub.Event<RowingAdditionalStatus1Event>();
        this.rowingAdditionalStatus1Event.registerChangedEvent(enableDisableFunc);

        this._rowingAdditionalStatus2Event = new pubSub.Event<RowingAdditionalStatus2Event>();
        this.rowingAdditionalStatus2Event.registerChangedEvent(enableDisableFunc);

        this._rowingStrokeDataEvent = new pubSub.Event<RowingStrokeDataEvent>();
        this.rowingStrokeDataEvent.registerChangedEvent(enableDisableFunc);

        this._rowingAdditionalStrokeDataEvent = new pubSub.Event<RowingAdditionalStrokeDataEvent>();
        this.rowingAdditionalStrokeDataEvent.registerChangedEvent(enableDisableFunc);

        this._rowingSplitIntervalDataEvent = new pubSub.Event<RowingSplitIntervalDataEvent>();
        this.rowingSplitIntervalDataEvent.registerChangedEvent(enableDisableFunc);

        this._rowingAdditionalSplitIntervalDataEvent = new pubSub.Event<RowingAdditionalSplitIntervalDataEvent>();
        this.rowingAdditionalSplitIntervalDataEvent.registerChangedEvent(enableDisableFunc);

        this._workoutSummaryDataEvent = new pubSub.Event<WorkoutSummaryDataEvent>();
        this.workoutSummaryDataEvent.registerChangedEvent(enableDisableFunc);

        this._additionalWorkoutSummaryDataEvent = new pubSub.Event<AdditionalWorkoutSummaryDataEvent>();
        this.additionalWorkoutSummaryDataEvent.registerChangedEvent(enableDisableFunc);

        this._additionalWorkoutSummaryData2Event = new pubSub.Event<AdditionalWorkoutSummaryData2Event>();
        this.additionalWorkoutSummaryData2Event.registerChangedEvent(enableDisableFunc);

        this._heartRateBeltInformationEvent = new pubSub.Event<HeartRateBeltInformationEvent>();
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
    protected removeDevice(device : DeviceInfo) {
        var index=this._devices.indexOf(device);
        if (index>=0) this._devices.splice(index,1);
    }

    /**
     *
     * @param device
     */
    protected addDevice(device : DeviceInfo) {
        var existing = this.findDevice(device.name);
        if (existing) this.removeDevice(existing);

        this._devices.push(device);
        //sort on hightest quality above
        this._devices.sort((device1,device2 : DeviceInfo) : number=>{ return device2.quality-device1.quality });
    }

    /**
     *
     * @param name
     * @returns {DeviceInfo}
     */
    protected findDevice(name : string) : DeviceInfo {
        var result : DeviceInfo=null;
        this._devices.forEach((device)=> {
            if (device.name==name) result=device;
        });
        return result;
    }

    /**
     *
     */
    public stopScan() {
        if (this.connectionState==MonitorConnectionState.scanning) {
            this.driver.stopScan();            }

    }

    /**
     * Scan for device use the deviceFound to connect .
     * @param deviceFound
     */
    public startScan(deviceFound : (device : DeviceInfo)=>boolean,errorFn? : ErrorHandler ) :Promise<void> {

        try {
            this.checkInitDriver();
            this._devices=[];
            // Save it for next time we use the this.
            //localStorage.setItem('deviceName', this._deviceName);

            // Call stop before you start, just in case something else is running.
            this.stopScan();
            this.changeConnectionState(MonitorConnectionState.scanning);

            // Only report s once.
            //evothings.easyble.reportDeviceOnce(true);


            return this.driver.startScan(
                (device) => {
                    // Do not show un-named devices.
                    /*var deviceName = device.advertisementData ?
                     device.advertisementData.kCBAdvDataLocalName : null;
                     */
                    if (!device.name) {
                        return
                    }

                    // Print "name : mac address" for every device found.
                    this.debugInfo(device.name + ' : ' + device.address.toString().split(':').join(''));
                    
                    // If my device is found connect to it.
                    //find any thing starting with PM and then a number a space and a serial number
                    if ( device.name.match(/PM\d \d*/g) ) {

                        this.showInfo('Status: DeviceInfo found: ' + device.name);
                        var deviceInfo : DeviceInfo={
                            connected:false,
                            _internalDevice: device,
                            name:device.name,
                            address:device.address,
                            quality: 2* (device.rssi + 100) };
                        this.addDevice(deviceInfo);
                        if ( deviceFound && deviceFound(deviceInfo)) {
                            this.connectToDevice(deviceInfo.name);
                        }

                    }
                }

            ).then(()=> {
                this.showInfo('Status: Scanning...');
            }).catch(
                this.getErrorHandlerFunc("Scan error",(e)=>{
                    if (errorFn) errorFn(e);
                    if (this.connectionState<MonitorConnectionState.connected)
                      this.changeConnectionState(MonitorConnectionState.deviceReady);
                })
            );

        }
        
        catch (e) {
            if (this.connectionState<MonitorConnectionState.connected)
              this.changeConnectionState(MonitorConnectionState.inactive);
            this.getErrorHandlerFunc("Scan error",errorFn)(e);
            return Promise.reject(e);
        }
    }            



    /**
     * connect to a specific device. This should be a PM5 device which is found by the startScan. You can
     * only call this function after startScan is called. Connection to a device will stop the scan.
     * @param deviceName
     */
    public connectToDevice(deviceName : string) : Promise<void> {
        this.showInfo('Status: Connecting...');
        this.stopScan();
        this.changeConnectionState(MonitorConnectionState.connecting);
        var deviceInfo = this.findDevice(deviceName);
        if (!deviceInfo) throw `Device ${deviceName} not found`;
        this._deviceInfo = deviceInfo;


        return this.driver.connect(deviceInfo._internalDevice,
            () => {
                this.changeConnectionState(MonitorConnectionState.deviceReady);
                this.showInfo('Disconnected');
                if (this.autoReConnect && !this.currentDriverIsWebBlueTooth()) {
                    //do not auto connect too quick otherwise it will reconnect when
                    //the device has triggered a disconenct and it will end up half disconnected
                    setTimeout(()=>{
                        this.startScan((device:DeviceInfo)=> {
                            return device.name == deviceName
                        });
                    },2000);
                    
                }
            }
            ).then(()=> {
                this.changeConnectionState(MonitorConnectionState.connected);
                this.showInfo('Status: Connected');

                return this.readPheripheralInfo()
            }).then( ()=> {
                // Debug logging of all services, characteristics and descriptors
                // reported by the BLE board.
                this.deviceConnected();
            }).catch((errorCode)=> {
                this.changeConnectionState(MonitorConnectionState.deviceReady);
                this.handleError(errorCode);

            });
    }

    /**
     * the promise is never fail
     * @param serviceUUID
     * @param UUID
     * @param readValue
     */
    protected readStringCharacteristic(serviceUUID : string,UUID : string) : Promise<string> {
        return new Promise<string>((resolve, reject) => {
            this.driver.readCharacteristic(serviceUUID, UUID).then(
                (data:ArrayBuffer)=> {
                    resolve(utils.bufferToString(data));
                },
                reject   
            )
        })
    }

    /**
     * the promise will never fail
     * @param done
     */
    protected readSampleRate( )  : Promise<void>  {
        return this.driver.readCharacteristic(ble.PMROWING_SERVICE,ble.ROWING_STATUS_SAMPLE_RATE_CHARACTERISIC)
             .then((data:ArrayBuffer)=>{
                var view = new DataView(data);
                this._sampleRate= view.getUint8(0);
            })
    }

    /**
     *             
     * @param done
     */
    protected readPheripheralInfo() :Promise<void> {
        return new Promise<void>((resolve, reject) => {
            Promise.all([  

                this.readStringCharacteristic(ble.PMDEVICE_INFO_SERVICE, ble.SERIALNUMBER_CHARACTERISTIC)
                    .then((value:string)=> {
                        this._deviceInfo.serial = value;
                    }),
                this.readStringCharacteristic(ble.PMDEVICE_INFO_SERVICE, ble.HWREVISION_CHARACTERISIC)
                    .then((value:string)=> {
                        this._deviceInfo.hardwareRevision = value;
                    }),
                this.readStringCharacteristic(ble.PMDEVICE_INFO_SERVICE, ble.FWREVISION_CHARACTERISIC)
                    .then((value:string)=> {
                        this._deviceInfo.firmwareRevision = value;
                    }),
                this.readStringCharacteristic(ble.PMDEVICE_INFO_SERVICE, ble.MANUFNAME_CHARACTERISIC)
                    .then((value:string)=> {
                        this._deviceInfo.manufacturer = value;
                        this._deviceInfo.connected = true;
                    }),
                this.readSampleRate()

            ]).then(
                ()=>{resolve()},
                (e)=>{this.handleError(e); resolve(e)}); //log erro let not get this into the way of connecting
        });



    }


    /**
     *
     * @param data
     */
    protected handleRowingGeneralStatus(data:DataView) {
        var parsed:RowingGeneralStatus = {
            elapsedTime: utils.getUint24(data, ble.PM_Rowing_Status_BLE_Payload.ELAPSED_TIME_LO) * 10, //in mili seconds
            distance: utils.getUint24(data, ble.PM_Rowing_Status_BLE_Payload.DISTANCE_LO) / 10,
            workoutType: data.getUint8(ble.PM_Rowing_Status_BLE_Payload.WORKOUT_TYPE),
            intervalType: data.getUint8(ble.PM_Rowing_Status_BLE_Payload.INTERVAL_TYPE),
            workoutState: data.getUint8(ble.PM_Rowing_Status_BLE_Payload.WORKOUT_STATE),
            rowingState: data.getUint8(ble.PM_Rowing_Status_BLE_Payload.ROWING_STATE),
            strokeState: data.getUint8(ble.PM_Rowing_Status_BLE_Payload.STROKE_STATE),
            totalWorkDistance:utils.getUint24(data, ble.PM_Rowing_Status_BLE_Payload.TOTAL_WORK_DISTANCE_LO),
            workoutDuration:utils.getUint24(data, ble.PM_Rowing_Status_BLE_Payload.WORKOUT_DURATION_LO),
            workoutDurationType :data.getUint8(ble.PM_Rowing_Status_BLE_Payload.WORKOUT_DURATION_TYPE),
            dragFactor : data.getUint8(ble.PM_Rowing_Status_BLE_Payload.DRAG_FACTOR),
        };
        if (parsed.workoutDurationType==WorkoutDurationType.time)
            parsed.workoutDuration=parsed.workoutDuration*10;//in mili seconds
        if (JSON.stringify(this.rowingGeneralStatus) !== JSON.stringify(parsed)) {
            this.rowingGeneralStatusEvent.pub(parsed);
            this._rowingGeneralStatus=parsed;

        }


    }

    protected calcPace(lowByte,highByte : number) {
       return (lowByte +  highByte*256)*10;

    }
    /**
     *
     * @param data
     */
    protected handleRowingAdditionalStatus1(data:DataView) {
        var parsed:RowingAdditionalStatus1 = {
            elapsedTime: utils.getUint24(data, ble.PM_Extra_Status1_BLE_Payload.ELAPSED_TIME_LO)* 10, //in mili seconds
            speed : data.getUint16(ble.PM_Extra_Status1_BLE_Payload.SPEED_LO,true)/1000,  // m/s
            strokeRate : data.getUint8(ble.PM_Extra_Status1_BLE_Payload.STROKE_RATE),
            heartRate : utils.valueToNullValue(data.getUint8(ble.PM_Extra_Status1_BLE_Payload.HEARTRATE),255),
            currentPace : this.calcPace(data.getUint8(ble.PM_Extra_Status1_BLE_Payload.CURRENT_PACE_LO),data.getUint8(ble.PM_Extra_Status1_BLE_Payload.CURRENT_PACE_HI)),
            averagePace : this.calcPace(data.getUint8(ble.PM_Extra_Status1_BLE_Payload.AVG_PACE_LO),data.getUint8(ble.PM_Extra_Status1_BLE_Payload.AVG_PACE_HI)),
            restDistance : data.getUint16(ble.PM_Extra_Status1_BLE_Payload.REST_DISTANCE_LO,true),
            restTime : utils.getUint24(data,ble.PM_Extra_Status1_BLE_Payload.REST_TIME_LO)*10, //mili seconds
            averagePower : null,
            ergMachineType : null
        };
        if (data.byteLength>ble.PM_Mux_Extra_Status1_BLE_Payload.AVG_POWER_HI) //multiplexed only (19 bytes incl. erg machine type)
            parsed.averagePower=data.getUint16(ble.PM_Mux_Extra_Status1_BLE_Payload.AVG_POWER_LO,true);
        //the erg machine type is the last byte: byte 16 of the characteristic (17 bytes), byte 18 when multiplexed (19 bytes)
        if (data.byteLength>ble.PM_Mux_Extra_Status1_BLE_Payload.ERG_MACHINE_TYPE)
            parsed.ergMachineType=data.getUint8(ble.PM_Mux_Extra_Status1_BLE_Payload.ERG_MACHINE_TYPE);
        else if (data.byteLength==ble.PM_Extra_Status1_BLE_Payload.BLE_PAYLOAD_SIZE)
            parsed.ergMachineType=data.getUint8(ble.PM_Extra_Status1_BLE_Payload.ERG_MACHINE_TYPE);

        if ( JSON.stringify(this.rowingAdditionalStatus1) !== JSON.stringify(parsed)) {
            this.rowingAdditionalStatus1Event.pub(parsed);
            this._rowingAdditionalStatus1=parsed;
        }
    }

    /**
     *
     * @param data
     */
    protected handleRowingAdditionalStatus2(data:DataView) {
        var parsed:RowingAdditionalStatus2;
        if (data.byteLength == ble.PM_Extra_Status2_BLE_Payload.BLE_PAYLOAD_SIZE) {
            parsed = {
                elapsedTime: utils.getUint24(data, ble.PM_Extra_Status2_BLE_Payload.ELAPSED_TIME_LO) * 10, //in mili seconds
                intervalCount: data.getUint8(ble.PM_Extra_Status2_BLE_Payload.INTERVAL_COUNT),
                averagePower: data.getUint16(ble.PM_Extra_Status2_BLE_Payload.AVG_POWER_LO,true),
                totalCalories: data.getUint16(ble.PM_Extra_Status2_BLE_Payload.TOTAL_CALORIES_LO,true),
                splitAveragePace: this.calcPace(data.getUint8(ble.PM_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_PACE_LO),data.getUint8(ble.PM_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_PACE_HI)),// ms,
                splitAveragePower: data.getUint16(ble.PM_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_POWER_LO,true),//watt
                splitAverageCalories: data.getUint16(ble.PM_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_CALORIES_LO,true), // cal/hour
                lastSplitTime: utils.getUint24(data, ble.PM_Extra_Status2_BLE_Payload.LAST_SPLIT_TIME_LO) *100, //24 bit, 0.1 sec lsb -> ms
                lastSplitDistance: utils.getUint24(data, ble.PM_Extra_Status2_BLE_Payload.LAST_SPLIT_DISTANCE_LO)
            };
        }
        else {
            parsed = {
                elapsedTime: utils.getUint24(data, ble.PM_Mux_Extra_Status2_BLE_Payload.ELAPSED_TIME_LO) * 10, //in mili seconds
                intervalCount: data.getUint8(ble.PM_Mux_Extra_Status2_BLE_Payload.INTERVAL_COUNT),
                averagePower: null,
                totalCalories: data.getUint16(ble.PM_Mux_Extra_Status2_BLE_Payload.TOTAL_CALORIES_LO,true),
                splitAveragePace: this.calcPace(data.getUint8(ble.PM_Mux_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_PACE_LO),data.getUint8(ble.PM_Mux_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_PACE_HI)), //ms,
                splitAveragePower: data.getUint16(ble.PM_Mux_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_POWER_LO,true),//watt
                splitAverageCalories: data.getUint16(ble.PM_Mux_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_CALORIES_LO,true), // cal/hour
                lastSplitTime: utils.getUint24(data, ble.PM_Mux_Extra_Status2_BLE_Payload.LAST_SPLIT_TIME_LO) *100, //24 bit, 0.1 sec lsb -> ms
                lastSplitDistance: utils.getUint24(data, ble.PM_Mux_Extra_Status2_BLE_Payload.LAST_SPLIT_DISTANCE_LO)

            }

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
    protected handleRowingStrokeData(data:DataView)  {

        var parsed:RowingStrokeData;
        if (data.byteLength == ble.PM_Stroke_Data_BLE_Payload.BLE_PAYLOAD_SIZE) {
            parsed = {
                elapsedTime: utils.getUint24(data, ble.PM_Stroke_Data_BLE_Payload.ELAPSED_TIME_LO) * 10, //in mili seconds
                distance: utils.getUint24(data, ble.PM_Stroke_Data_BLE_Payload.DISTANCE_LO) / 10, //meter
                driveLength: data.getUint8(ble.PM_Stroke_Data_BLE_Payload.DRIVE_LENGTH) / 100, //meters
                driveTime: data.getUint8(ble.PM_Stroke_Data_BLE_Payload.DRIVE_TIME) * 10, //ms
                strokeRecoveryTime: (data.getUint8(ble.PM_Stroke_Data_BLE_Payload.STROKE_RECOVERY_TIME_LO) + data.getUint8(ble.PM_Stroke_Data_BLE_Payload.STROKE_RECOVERY_TIME_HI)*256) * 10, //ms
                strokeDistance: (data.getUint8(ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_DISTANCE_LO)+data.getUint8(ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_DISTANCE_HI)*256) / 100,//meter
                peakDriveForce: data.getUint16(ble.PM_Stroke_Data_BLE_Payload.PEAK_DRIVE_FORCE_LO,true) / 10, //lbs
                averageDriveForce: data.getUint16(ble.PM_Stroke_Data_BLE_Payload.AVG_DRIVE_FORCE_LO,true) / 10, //lbs
                workPerStroke: data.getUint16(ble.PM_Stroke_Data_BLE_Payload.WORK_PER_STROKE_LO,true) / 10, //jouls
                strokeCount: data.getUint8(ble.PM_Stroke_Data_BLE_Payload.STROKE_COUNT_LO)+data.getUint8(ble.PM_Stroke_Data_BLE_Payload.STROKE_COUNT_HI) * 256 //PM bug: LSB and MSB are swapped
            }
        }
        else {
            parsed = {
                elapsedTime: utils.getUint24(data, ble.PM_Mux_Stroke_Data_BLE_Payload.ELAPSED_TIME_LO) * 10, //in mili seconds
                distance: utils.getUint24(data, ble.PM_Mux_Stroke_Data_BLE_Payload.DISTANCE_LO) / 10, //meter
                driveLength: data.getUint8(ble.PM_Mux_Stroke_Data_BLE_Payload.DRIVE_LENGTH) / 100, //meters
                driveTime: data.getUint8(ble.PM_Mux_Stroke_Data_BLE_Payload.DRIVE_TIME) * 10, //ms
                strokeRecoveryTime: data.getUint16(ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_RECOVERY_TIME_LO,true) * 10, //ms
                strokeDistance: (data.getUint8(ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_DISTANCE_LO)+data.getUint8(ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_DISTANCE_HI)*256) / 100,//meter
                peakDriveForce: data.getUint16(ble.PM_Mux_Stroke_Data_BLE_Payload.PEAK_DRIVE_FORCE_LO,true) / 10, //lbs
                averageDriveForce: data.getUint16(ble.PM_Mux_Stroke_Data_BLE_Payload.AVG_DRIVE_FORCE_LO,true) / 10, //lbs
                workPerStroke: null,
                strokeCount: data.getUint8(ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_COUNT_LO)+data.getUint8(ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_COUNT_HI) * 256 //PM bug: LSB and MSB are swapped
            }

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
    protected handleRowingAdditionalStrokeData(data:DataView)  {

        var parsed:RowingAdditionalStrokeData = {
            elapsedTime: utils.getUint24(data, ble.PM_Extra_Stroke_Data_BLE_Payload.ELAPSED_TIME_LO) * 10, //in mili seconds
            strokePower : data.getUint8(ble.PM_Extra_Stroke_Data_BLE_Payload.STROKE_POWER_LO) +data.getUint8(ble.PM_Extra_Stroke_Data_BLE_Payload.STROKE_POWER_HI) *256,  //watts
            strokeCalories : data.getUint16(ble.PM_Extra_Stroke_Data_BLE_Payload.STROKE_CALORIES_LO,true), //cal/hr
            strokeCount: data.getUint8(ble.PM_Extra_Stroke_Data_BLE_Payload.STROKE_COUNT_LO)+data.getUint8(ble.PM_Extra_Stroke_Data_BLE_Payload.STROKE_COUNT_HI) * 256, //PM bug: LSB and MSB are swapped
            projectedWorkTime : utils.getUint24(data, ble.PM_Extra_Stroke_Data_BLE_Payload.PROJ_WORK_TIME_LO)*1000, //ms
            projectedWorkDistance : utils.getUint24(data, ble.PM_Extra_Stroke_Data_BLE_Payload.PROJ_WORK_DIST_LO), //meter
            workPerStroke : null //filled when multiplexed is true
        };
        if (data.byteLength>ble.PM_Mux_Extra_Stroke_Data_BLE_Payload.WORK_PER_STROKE_HI)
            parsed.workPerStroke =  data.getUint16(ble.PM_Mux_Extra_Stroke_Data_BLE_Payload.WORK_PER_STROKE_LO,true)/10; //0.1 Joules -> Joules
        if (JSON.stringify(this.rowingAdditionalStrokeData) !== JSON.stringify(parsed)) {
            this.rowingAdditionalStrokeDataEvent.pub(parsed);
            this._rowingAdditionalStrokeData = parsed;
        }
    }

    /**
     *
     * @param data
     */
    protected handleRowingSplitIntervalData(data:DataView)  {

        var parsed:RowingSplitIntervalData = {
            elapsedTime: utils.getUint24(data, ble.PM_Split_Interval_Data_BLE_Payload.ELAPSED_TIME_LO) * 10, //in mili seconds
            distance :  utils.getUint24(data, ble.PM_Split_Interval_Data_BLE_Payload.DISTANCE_LO)/10, //meters
            intervalTime : utils.getUint24(data, ble.PM_Split_Interval_Data_BLE_Payload.SPLIT_TIME_LO)*100,
            intervalDistance : utils.getUint24(data, ble.PM_Split_Interval_Data_BLE_Payload.SPLIT_DISTANCE_LO),
            intervalRestTime : data.getUint16(ble.PM_Split_Interval_Data_BLE_Payload.REST_TIME_LO,true)*1000,
            intervalRestDistance : data.getUint16(ble.PM_Split_Interval_Data_BLE_Payload.REST_DISTANCE_LO,true),//meter
            intervalType : data.getUint8(ble.PM_Split_Interval_Data_BLE_Payload.TYPE),
            intervalNumber : data.getUint8(ble.PM_Split_Interval_Data_BLE_Payload.INT_NUMBER),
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
    protected handleRowingAdditionalSplitIntervalData(data:DataView)  {

        var parsed:RowingAdditionalSplitIntervalData = {
            elapsedTime: utils.getUint24(data, ble.PM_Extra_Split_Interval_Data_BLE_Payload.ELAPSED_TIME_LO) * 10, //in mili seconds
            intervalAverageStrokeRate :  data.getUint8(ble.PM_Extra_Split_Interval_Data_BLE_Payload.STROKE_RATE),
            intervalWorkHeartrate :  data.getUint8(ble.PM_Extra_Split_Interval_Data_BLE_Payload.WORK_HR),
            intervalRestHeartrate :   data.getUint8(ble.PM_Extra_Split_Interval_Data_BLE_Payload.REST_HR),
            intervalAveragePace :  data.getUint16(ble.PM_Extra_Split_Interval_Data_BLE_Payload.AVG_PACE_LO,true)*100, //0.1 sec lsb -> ms
            intervalTotalCalories : data.getUint16(ble.PM_Extra_Split_Interval_Data_BLE_Payload.CALORIES_LO,true),
            intervalAverageCalories : data.getUint16(ble.PM_Extra_Split_Interval_Data_BLE_Payload.AVG_CALORIES_LO,true),
            intervalSpeed : data.getUint16(ble.PM_Extra_Split_Interval_Data_BLE_Payload.SPEED_LO,true)/1000, //m/s
            intervalPower : data.getUint16(ble.PM_Extra_Split_Interval_Data_BLE_Payload.POWER_LO,true),
            splitAverageDragFactor :  data.getUint8(ble.PM_Extra_Split_Interval_Data_BLE_Payload.AVG_DRAG_FACTOR),
            intervalNumber :  data.getUint8(ble.PM_Extra_Split_Interval_Data_BLE_Payload.INT_NUMBER),
            ergMachineType : null
        };
        if (data.byteLength>ble.PM_Extra_Split_Interval_Data_BLE_Payload.ERG_MACHINE_TYPE)
            parsed.ergMachineType=data.getUint8(ble.PM_Extra_Split_Interval_Data_BLE_Payload.ERG_MACHINE_TYPE);

        if (JSON.stringify(this.rowingAdditionalSplitIntervalData) !== JSON.stringify(parsed)) {
            this.rowingAdditionalSplitIntervalDataEvent.pub(parsed);
            this._rowingAdditionalSplitIntervalData = parsed;
        }
    }

    /**
     *
     * @param data
     */
    protected handleWorkoutSummaryData(data:DataView)  {

        var parsed:WorkoutSummaryData = {
            logEntryDate : data.getUint16(ble.PM_Workout_Summary_Data_BLE_Payload.LOG_DATE_LO,true),
            logEntryTime : data.getUint16(ble.PM_Workout_Summary_Data_BLE_Payload.LOG_TIME_LO,true),
            elapsedTime : utils.getUint24(data, ble.PM_Workout_Summary_Data_BLE_Payload.ELAPSED_TIME_LO) * 10,
            distance :  utils.getUint24(data, ble.PM_Workout_Summary_Data_BLE_Payload.DISTANCE_LO)/10,
            averageStrokeRate : data.getUint8(ble.PM_Workout_Summary_Data_BLE_Payload.AVG_SPM),
            endingHeartrate : data.getUint8(ble.PM_Workout_Summary_Data_BLE_Payload.END_HR),
            averageHeartrate : data.getUint8(ble.PM_Workout_Summary_Data_BLE_Payload.AVG_HR),
            minHeartrate : data.getUint8(ble.PM_Workout_Summary_Data_BLE_Payload.MIN_HR),
            maxHeartrate : data.getUint8(ble.PM_Workout_Summary_Data_BLE_Payload.MAX_HR),
            dragFactorAverage : data.getUint8(ble.PM_Workout_Summary_Data_BLE_Payload.AVG_DRAG_FACTOR),
            recoveryHeartRate : data.getUint8(ble.PM_Workout_Summary_Data_BLE_Payload.RECOVERY_HR),
            workoutType  : data.getUint8(ble.PM_Workout_Summary_Data_BLE_Payload.WORKOUT_TYPE),
            averagePace : null
        };

        if (data.byteLength==ble.PM_Workout_Summary_Data_BLE_Payload.BLE_PAYLOAD_SIZE) {
            parsed.averagePace = data.getUint16(ble.PM_Workout_Summary_Data_BLE_Payload.AVG_PACE_LO,true)*100; //0.1 sec lsb -> ms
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
    protected handleAdditionalWorkoutSummaryData(data:DataView)  {

        var parsed:AdditionalWorkoutSummaryData;
        if (data.byteLength==ble.PM_Extra_Workout_Summary_Data_BLE_Payload.DATA_BLE_PAYLOAD_SIZE) {
            parsed = {
                logEntryDate : data.getUint16(ble.PM_Extra_Workout_Summary_Data_BLE_Payload.LOG_DATE_LO,true),
                logEntryTime : data.getUint16(ble.PM_Extra_Workout_Summary_Data_BLE_Payload.LOG_TIME_LO,true),
                intervalType : data.getUint8(ble.PM_Extra_Workout_Summary_Data_BLE_Payload.SPLIT_INT_TYPE),
                intervalSize: data.getUint16(ble.PM_Extra_Workout_Summary_Data_BLE_Payload.SPLIT_INT_SIZE_LO,true),//meters or seconds
                intervalCount:   data.getUint8(ble.PM_Extra_Workout_Summary_Data_BLE_Payload.SPLIT_INT_COUNT),
                totalCalories: data.getUint16(ble.PM_Extra_Workout_Summary_Data_BLE_Payload.WORK_CALORIES_LO,true),
                watts: data.getUint16(ble.PM_Extra_Workout_Summary_Data_BLE_Payload.WATTS_LO,true),
                totalRestDistance :  utils.getUint24(data, ble.PM_Extra_Workout_Summary_Data_BLE_Payload.TOTAL_REST_DISTANCE_LO) ,
                intervalRestTime : data.getUint16(ble.PM_Extra_Workout_Summary_Data_BLE_Payload.INTERVAL_REST_TIME_LO,true),
                averageCalories : data.getUint16(ble.PM_Extra_Workout_Summary_Data_BLE_Payload.AVG_CALORIES_LO,true)
            }

        }
        else {
            parsed = {
                logEntryDate : data.getUint16(ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.LOG_DATE_LO,true),
                logEntryTime : data.getUint16(ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.LOG_TIME_LO,true),
                intervalType : null,
                intervalSize: data.getUint16(ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.SPLIT_INT_SIZE_LO,true),//meters or seconds
                intervalCount:   data.getUint8(ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.SPLIT_INT_COUNT),
                totalCalories: data.getUint16(ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.WORK_CALORIES_LO,true),
                watts: data.getUint16(ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.WATTS_LO,true),
                totalRestDistance :  utils.getUint24(data, ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.TOTAL_REST_DISTANCE_LO) ,
                intervalRestTime : data.getUint16(ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.INTERVAL_REST_TIME_LO,true),
                averageCalories : data.getUint16(ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.AVG_CALORIES_LO,true)
            }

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
    protected handleAdditionalWorkoutSummaryData2(data:DataView)  {

        var gameIdentifier = data.getUint8(ble.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload.GAME_ID);
        var parsed:AdditionalWorkoutSummaryData2 = {
                logEntryDate : data.getUint16(ble.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload.LOG_DATE_LO,true),
                logEntryTime : data.getUint16(ble.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload.LOG_TIME_LO,true),
                averagePace : data.getUint16(ble.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload.AVG_PACE_LO,true)*100, //0.1 sec lsb -> ms
                gameIdentifier : gameIdentifier,
                gameId : gameIdentifier & 0x0F, //lower nibble
                workoutVerified : (gameIdentifier & 0xF0) >> 4, //upper nibble
                gameScore :  data.getUint16(ble.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload.GAME_SCORE_LO,true),
                ergMachineType : data.getUint8(ble.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload.MACHINE_TYPE),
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
    protected handleHeartRateBeltInformation(data:DataView)  {

        var parsed:HeartRateBeltInformation = {
            manufacturerId : data.getUint8(ble.PM_Heart_Rate_Belt_Info_BLE_Payload.MANUFACTURER_ID),
            deviceType: data.getUint8(ble.PM_Heart_Rate_Belt_Info_BLE_Payload.DEVICE_TYPE),
            beltId : data.getUint32(ble.PM_Heart_Rate_Belt_Info_BLE_Payload.BELT_ID_LO,true),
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
    protected deviceConnected() {
        this.debugInfo("readServices success");


        this.debugInfo('Status: notifications are activated');
        //handle to the notification

        this.changeConnectionState(MonitorConnectionState.servicesFound);
        //first enable all notifications and wait till they are active
        //and then set the connection state to ready           
        this.handleCSafeNotifications().then(()=>{
            return this.enableDisableNotification()
        }).then(()=>{
            //fix problem of notifications not completaly ready yet
            
                this.changeConnectionState(MonitorConnectionState.readyForCommunication);   
          
                         
        }).catch(this.handleError);

        //allways connect to csafe
        
    }

    public handleCSafeNotifications(): Promise<void> {
        
        this.traceInfo("enable notifications csafe");
        return this.enableNotification(ble.PMCONTROL_SERVICE,ble.RECEIVE_FROM_PM_CHARACTERISIC,
            (data:ArrayBuffer) => {
                var dataView = new DataView(data);
                this.handeReceivedDriverData(dataView);
          }
        ).catch(this.getErrorHandlerFunc(""));
    }
    /**
     *
     * @param data
     */
    protected handleDataCallbackMulti(data:ArrayBuffer) {
        //this.debugInfo("multi data received: " + evothings.util.typedArrayToHexString(data));

        var ar = new DataView(data);
        var dataType:ble.PM_Multiplexed_Info_Type_ID = ar.getUint8(0);
        ar = new DataView(data, 1);
        switch (dataType) {
            case ble.PM_Multiplexed_Info_Type_ID.ROWING_GENERAL_STATUS : {
                if (this.rowingGeneralStatusEvent.count>0) this.handleRowingGeneralStatus(ar);
                break;
            }
            case ble.PM_Multiplexed_Info_Type_ID.ROWING_ADDITIONAL_STATUS1 : {
                if (this.rowingAdditionalStatus1Event.count>0) this.handleRowingAdditionalStatus1(ar);
                break;
            }
            case ble.PM_Multiplexed_Info_Type_ID.ROWING_ADDITIONAL_STATUS2 : {
                if (this.rowingAdditionalStatus2Event.count>0) this.handleRowingAdditionalStatus2(ar);
                break;
            }
            case ble.PM_Multiplexed_Info_Type_ID.STROKE_DATA_STATUS : {
                if (this.rowingStrokeDataEvent.count>0) this.handleRowingStrokeData(ar);
                break;
            }
            case ble.PM_Multiplexed_Info_Type_ID.EXTRA_STROKE_DATA_STATUS : {
                if (this.rowingAdditionalStrokeDataEvent.count>0) this.handleRowingAdditionalStrokeData(ar);
                break;
            }
            case ble.PM_Multiplexed_Info_Type_ID.SPLIT_INTERVAL_STATUS : {
                if (this.rowingSplitIntervalDataEvent.count>0) this.handleRowingSplitIntervalData(ar);
                break;
            }
            case ble.PM_Multiplexed_Info_Type_ID.EXTRA_SPLIT_INTERVAL_STATUS : {
                if (this.rowingAdditionalSplitIntervalDataEvent.count>0) this.handleRowingAdditionalSplitIntervalData(ar);
                break;
            }
            case ble.PM_Multiplexed_Info_Type_ID.WORKOUT_SUMMARY_STATUS : {
                if (this.workoutSummaryDataEvent.count>0) this.handleWorkoutSummaryData(ar);
                break;
            }
            case ble.PM_Multiplexed_Info_Type_ID.EXTRA_WORKOUT_SUMMARY_STATUS1 : {
                if (this.additionalWorkoutSummaryDataEvent.count>0) this.handleAdditionalWorkoutSummaryData(ar);
                break;
            }
            case ble.PM_Multiplexed_Info_Type_ID.HEART_RATE_BELT_INFO_STATUS : {
                if (this.heartRateBeltInformationEvent.count>0) this.handleHeartRateBeltInformation(ar);
                break;
            }
            case ble.PM_Multiplexed_Info_Type_ID.EXTRA_WORKOUT_SUMMARY_STATUS2 : {
                if (this.additionalWorkoutSummaryData2Event.count>0) this.handleAdditionalWorkoutSummaryData2(ar);
                break;
            }

        }
    };

    /**
     *
     * @param data
     * @param func
     */
    protected handleDataCallback(data:ArrayBuffer, func:(data:DataView)=>void) {
        //this.debugInfo("data received: " + evothings.util.typedArrayToHexString(data));

        var ar = new DataView(data);
        //call the function within the scope of the object
        func.apply(this,[ar]);
    }
    protected driver_write( data:ArrayBufferView) : Promise<void> {
        
        return this.driver.writeCharacteristic(ble.PMCONTROL_SERVICE,ble.TRANSMIT_TO_PM_CHARACTERISIC,data)
                        
    }
    protected getPacketSize() : number {
        return ble.PACKET_SIZE;
    }

}
