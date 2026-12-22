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
exports.PerformanceMonitorUsb = exports.TrainingData = exports.StrokeData = exports.UsbDevice = void 0;
const usb = require("./usb/index.js");
const pubSub = require("./pubsub.js");
const performancemonitorBase_js_1 = require("./performancemonitorBase.js");
const monitorBase_js_1 = require("./monitorBase.js");
class UsbDevice {
}
exports.UsbDevice = UsbDevice;
const WAIT_TIME_MEASURING = 30; //min ms when actively getting data when rowing or starting to row
const WAIT_TIME_INIT = 500; //min ms
const WAIT_TIME_LOW_RES = 200;
class StrokeData {
    constructor() {
        this.dragFactor = 0;
        this.workDistance = 0;
        this.workTime = 0;
        this.splitTime = 0;
        this.power = 0;
        this.strokesPerMinuteAverage = 0;
        this.strokesPerMinute = 0;
        this.distance = 0;
        //time =0;  //does not yet work remove for now
        this.totCalories = 0; // accumulated calories burned  CSAFE_GETCALORIES_CMD
        this.caloriesPerHour = 0; // calories/Hr derived from pace (GETPACE)
        this.heartRate = 0;
    }
}
exports.StrokeData = StrokeData;
class TrainingData {
    constructor() {
        this.duration = 0; //ms	
        this.distance = 0;
        this.workoutIntervalCount = 0;
        this.intervalType = 255 /* IntervalType.none */;
        this.restTime = 0;
        this.endDistance = 0;
        this.endDuration = 0;
    }
}
exports.TrainingData = TrainingData;
;
class PerformanceMonitorUsb extends performancemonitorBase_js_1.PerformanceMonitorBase {
    constructor() {
        super(...arguments);
        this._nSPMReads = 0;
        this._nSPM = 0;
        this._strokeStateEvent = new pubSub.Event();
        this._trainingDataEvent = new pubSub.Event();
        this._strokeDataEvent = new pubSub.Event();
        this._strokeData = new StrokeData();
        this._trainingData = new TrainingData();
        this._lastTrainingTime = new Date().getTime();
        this._lastLowResUpdate = null;
        this._autoUpdating = false;
        this._startPhaseTime = 0;
    }
    //sending and reading
    get strokeData() {
        return this._strokeData;
    }
    get trainingData() {
        return this._trainingData;
    }
    get strokeState() {
        return this._strokeState;
    }
    get device() {
        return this._device;
    }
    get strokeStateEvent() {
        return this._strokeStateEvent;
    }
    get trainingDataEvent() {
        return this._trainingDataEvent;
    }
    get strokeDataEvent() {
        return this._strokeDataEvent;
    }
    static canUseNodeHid() {
        return typeof nodehid != "undefined";
    }
    static canUseWebHid() {
        return typeof navigator.hid != "undefined";
    }
    static canUseCordovaHid() {
        return typeof cordova != "undefined" && typeof cordova.plugins != "undefined" && typeof cordova.plugins.UsbHid != "undefined";
    }
    static canUseUsb() {
        return PerformanceMonitorUsb.canUseNodeHid() ||
            PerformanceMonitorUsb.canUseWebHid() ||
            PerformanceMonitorUsb.canUseCordovaHid();
    }
    initialize() {
        super.initialize();
        this.initDriver();
        this._splitCommandsWhenToBigErrorMessage = false;
        this._receivePartialBuffers = false;
    }
    initDriver() {
        if (PerformanceMonitorUsb.canUseNodeHid()) {
            this._driver = new usb.DriverNodeHid();
        }
        else if (PerformanceMonitorUsb.canUseCordovaHid()) {
            this._driver = new usb.DriverCordovaHid();
        }
        else if (PerformanceMonitorUsb.canUseWebHid()) {
            this._driver = new usb.DriverWebHid();
        }
    }
    checkInitDriver() {
        if (!this._driver)
            this.initDriver();
        if (!this._driver)
            throw "No suitable driver found";
    }
    get driver() {
        return this._driver;
    }
    set driver(value) {
        this._driver = value;
    }
    driver_write(data) {
        if (this.connectionState != monitorBase_js_1.MonitorConnectionState.readyForCommunication)
            return Promise.reject("Can not write, erogmeter is not connected");
        return new Promise((resolve, reject) => {
            this._device.sendData(data.buffer)
                .then(resolve)
                .catch((err) => {
                //the usb has not an disconnect event, assume an error is an disconnect
                this.disconnected();
                reject(err);
            });
        });
    }
    receiveData(data) {
        this.handeReceivedDriverData(data);
    }
    sendCSafeBuffer(csafeBuffer) {
        if (this.connectionState != monitorBase_js_1.MonitorConnectionState.readyForCommunication)
            return Promise.reject("can not send data, not connected");
        return new Promise((resolve, reject) => {
            if (this.connectionState != monitorBase_js_1.MonitorConnectionState.readyForCommunication)
                reject("can not send data, not connected");
            //if buzy try again later, send receive one at a time
            /*if (this.csafeSendBuzy) {
                return Promise.reject("can not send data, ergometer send is aready buzy");
            }
            else*/
            {
                this.traceInfo("send " + JSON.stringify(csafeBuffer.rawCommands));
                //the send will resolve when all is received
                super.sendCSafeBuffer(csafeBuffer).then(() => {
                    resolve();
                }).catch((e) => {
                    //the usb has not an disconnect event, assume a write error is a disconnect.
                    //A command which is not answered in time (for example a proprietary command
                    //without authentication) is not a disconnect, keep the connection.
                    if (e != performancemonitorBase_js_1.CSAFE_TIME_OUT_ERROR)
                        this.disconnected();
                    this.handleError(e);
                    this.traceInfo("end buzy");
                    reject(e);
                });
            }
        });
    }
    requestDevics() {
        return new Promise((resolve, reject) => {
            try {
                this.checkInitDriver();
                this._driver.requestDevics().then((driverDevices) => {
                    var result = [];
                    driverDevices.forEach((driverDevice) => {
                        var device = new UsbDevice();
                        device.productId = driverDevice.productId;
                        device.productName = driverDevice.productName;
                        device.vendorId = driverDevice.vendorId;
                        device.serialNumber = driverDevice.serialNumber;
                        device._internalDevice = driverDevice;
                        result.push(device);
                    });
                    resolve(result);
                }).catch(reject);
            }
            catch (e) {
                reject(e);
            }
        });
    }
    disconnect() {
        if (this.connectionState >= monitorBase_js_1.MonitorConnectionState.deviceReady) {
            if (this._device)
                this._device.close();
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.deviceReady);
        }
    }
    disconnected() {
        if (this._device) {
            try {
                //release the device so it can be opened again, it can already be gone
                var closing = this._device.close();
                if (closing && closing.catch)
                    closing.catch(() => { });
            }
            catch (e) {
                //the device can already be gone
            }
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.deviceReady);
            this._device = null;
        }
    }
    connectToDevice(device) {
        if (!this._driver)
            return Promise.reject("driver not set");
        if (!device)
            return Promise.reject("device is null");
        this._device = device._internalDevice;
        this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.connecting);
        var result = this._device.open(this.disconnected.bind(this), this.handleError.bind(this), this.receiveData.bind(this));
        result.then(() => {
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.connected);
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.readyForCommunication);
        });
        return result;
    }
    getPacketSize() {
        return usb.USB_CSAVE_SIZE - 1;
    }
    highResolutionUpdate() {
        this.traceInfo("start high res update");
        var previousStrokeState = this.strokeState;
        return new Promise((resolve, reject) => {
            this.newCsafeBuffer()
                .getStrokeState({
                onDataReceived: (strokeState) => {
                    // Update the stroke phase.
                    this.newStrokeState(strokeState);
                }
            })
                .send()
                .then(() => {
                this.traceInfo("end high res update");
                if (this.strokeState != previousStrokeState) {
                    // If this is the dwell, complete the power curve.
                    //if (_previousStrokePhase == StrokePhase_Drive)
                    var now = new Date().getTime();
                    var doPowerCurveUpdate = this.strokeState == 4 /* StrokeState.recoveryState */;
                    if (doPowerCurveUpdate ||
                        this._lastLowResUpdate == null ||
                        (!this.isWaiting() && (now - this._lastLowResUpdate) > WAIT_TIME_LOW_RES)) {
                        this._lastLowResUpdate = now;
                        this.traceInfo("Start low res update");
                        this.lowResolutionUpdate().then(() => {
                            if (doPowerCurveUpdate && this.powerCurveEvent.count > 0) {
                                this.traceInfo("start power curveupdate");
                                this.handlePowerCurve().then(() => {
                                    this.traceInfo("end power curve and end low res update");
                                    this.traceInfo("resolve high");
                                    resolve();
                                }).catch(reject);
                            }
                            else {
                                this.traceInfo("end low res update");
                                this.traceInfo("resolve high");
                                resolve();
                            }
                        }).catch(reject);
                    }
                    else {
                        this.traceInfo("resolve high");
                        resolve();
                    }
                }
                else {
                    this.traceInfo("resolve high");
                    resolve();
                }
            })
                .catch(reject);
        });
    }
    handlePowerCurve() {
        return this.newCsafeBuffer()
            .getPowerCurve({
            onDataReceived: (curve) => {
                this.powerCurveEvent.pub(curve);
                this._powerCurve = curve;
            }
        })
            .send();
    }
    connected() {
        super.connected();
        //when connected start monitoring after all is handled
        setTimeout(() => {
            this.autoUpdate();
        }, 500);
    }
    listeningToEvents() {
        return;
    }
    autoUpdate(first = true) {
        this.traceInfo("auto update :" + first);
        //check on start if any one is listening, if not then
        //do not start the auto updating llop
        if (first && (this.strokeStateEvent.count == 0 &&
            this.trainingDataEvent.count == 0 &&
            this.strokeDataEvent.count == 0))
            return;
        //preventing starting update twice 
        //and stop when not connected any more
        if (this.connectionState == monitorBase_js_1.MonitorConnectionState.readyForCommunication
            && (!first || !this._autoUpdating)) {
            this._autoUpdating = true;
            //do not update while an csafe read write action is active
            //it is possible but you can get unexpected results because it may
            //change the order of things
            //ensure that allways an next update is called
            try {
                this.update().then(() => {
                    this.nextAutoUpdate();
                }).catch(error => {
                    this.handleError(error);
                    this.nextAutoUpdate();
                });
            }
            catch (error) {
                this.handleError(error);
                this.nextAutoUpdate();
            }
        }
        else {
            this.traceInfo("no auto update");
            this._autoUpdating = false;
        }
    }
    isWaiting() {
        const waitingStates = [0 /* WorkoutState.waitToBegin */,
            10 /* WorkoutState.workoutEnd */,
            11 /* WorkoutState.terminate */,
            12 /* WorkoutState.workoutLogged */,
            13 /* WorkoutState.rearm */];
        return (this.strokeState == 0 /* StrokeState.waitingForWheelToReachMinSpeedState */)
            && waitingStates.indexOf(this.trainingData.workoutState) >= 0;
    }
    nextAutoUpdate() {
        this.traceInfo("nextAutoUpdate");
        var waitTime = this.isWaiting() ? WAIT_TIME_INIT : WAIT_TIME_MEASURING;
        if (this.connectionState == monitorBase_js_1.MonitorConnectionState.readyForCommunication) {
            setTimeout(() => { this.autoUpdate(false); }, waitTime);
        }
        else
            this._autoUpdating = false;
    }
    update() {
        return new Promise((resolve, reject) => {
            this.highResolutionUpdate().then(() => {
                var currenttime = new Date().getTime();
                var diff = currenttime - this._lastTrainingTime; //note _lastTraingTime is initialized in trainingDataUpdate, which is called in the begining
                //when work out is buzy update every second, before update every 200 ms
                if ((this.trainingData.workoutState != 1 /* WorkoutState.workoutRow */ && diff > 200) ||
                    (this.trainingData.workoutState == 1 /* WorkoutState.workoutRow */ && diff > 1000)) {
                    this.traceInfo("start training update");
                    this.trainingDataUpdate().then(() => {
                        this.traceInfo("resolved training update");
                        resolve();
                    }, reject);
                }
                else
                    resolve();
            }).catch(reject);
        });
    }
    calcStrokeStateDuration() {
        var duration = 0;
        if (this.strokeState == 4 /* StrokeState.recoveryState */ ||
            this.strokeState == 2 /* StrokeState.drivingState */) {
            var endPhase = new Date().getTime();
            duration = endPhase - this._startPhaseTime;
            this._startPhaseTime = endPhase;
        }
        if (this.strokeState == 1 /* StrokeState.waitingForWheelToAccelerateState */ ||
            this.strokeState == 0 /* StrokeState.waitingForWheelToReachMinSpeedState */) {
            this._startPhaseTime = new Date().getTime();
        }
        return duration;
    }
    lowResolutionUpdate() {
        return this.newCsafeBuffer()
            .getDragFactor({
            onDataReceived: (value) => {
                this.strokeData.dragFactor = value;
            }
        })
            .getWorkDistance({
            onDataReceived: (value) => {
                this.strokeData.workDistance = value;
            }
        })
            /*.getWork({onDataReceived: (value) => {
                 this.strokeData.time=value;
            }})*/
            .getPace({
            onDataReceived: (pace) => {
                var caloriesPerHour = 0;
                var paced = pace / 1000.0; // formular needs pace in sec/m (not sec/km)
                if (pace > 0) {
                    //get cal/hr: Calories/Hr = (((2.8 / ( pace * pace * pace )) * ( 4.0 * 0.8604)) + 300.0)
                    var paced = pace / 1000.0; // formular needs pace in sec/m (not sec/km)
                    caloriesPerHour = Math.round(((2.8 / (paced * paced * paced)) * (4.0 * 0.8604)) + 300.0);
                }
                this.strokeData.caloriesPerHour = caloriesPerHour;
                // get pace in seconds / 500m           
                var fPace = pace / 2.0;
                this.strokeData.splitTime = fPace * 1000; //from seconds to ms
            }
        })
            .getCalories({
            onDataReceived: (value) => {
                this.strokeData.totCalories = value;
            }
        })
            .getCadence({
            onDataReceived: (value) => {
                if (value > 0) {
                    this._nSPM += value;
                    this._nSPMReads++;
                    this.strokeData.strokesPerMinute = value;
                    this.strokeData.strokesPerMinuteAverage = this._nSPM / this._nSPMReads;
                }
            }
        })
            .getPower({
            onDataReceived: (value) => {
                this.strokeData.power = value;
            }
        })
            .getWorkTime({
            onDataReceived: (value) => {
                this.strokeData.workTime = value;
            }
        })
            .getHorizontal({
            onDataReceived: (value) => {
                this.strokeData.distance = value;
            }
        })
            .getHeartRate({
            onDataReceived: (value) => {
                this.strokeData.heartRate = value;
            }
        })
            .getStrokeStats({
            onDataReceived: (strokeDistance, driveTime, strokeRecoveryTime, strokeCount) => {
                this.strokeData.strokeDistance = strokeDistance;
                this.strokeData.driveTime = driveTime;
                this.strokeData.strokeRecoveryTime = strokeRecoveryTime;
                this.strokeData.strokeCount = strokeCount;
                this.strokeDataEvent.pub(this.strokeData);
            }
        })
            .send()
            .then(() => {
            /*console.log({
                workTime:this.strokeData.workTime,
                distance:this.strokeData.distance ,
                workDistance: this.strokeData.workDistance

            });*/
            this.traceInfo("after low res update");
            this.strokeDataEvent.pub(this.strokeData);
        });
    }
    newStrokeState(state) {
        if (state != this.strokeState) {
            var oldState = this.strokeState;
            this._strokeState = state;
            var duration = this.calcStrokeStateDuration();
            this.strokeStateEvent.pub(oldState, state, duration);
        }
    }
    trainingDataUpdate() {
        this._lastTrainingTime = new Date().getTime();
        var changed = false;
        var strokeDataChanged = false;
        var actualDistance = 0;
        var actualTime = 0;
        var duration = 0;
        var distance = 0;
        return this.newCsafeBuffer()
            .getWorkoutType({ onDataReceived: (value) => {
                if (this.trainingData.workoutType != value) {
                    this.trainingData.workoutType = value;
                    changed = true;
                }
            } })
            .getWorkoutState({ onDataReceived: (value) => {
                if (this.trainingData.workoutState != value) {
                    this.trainingData.workoutState = value;
                    changed = true;
                }
            } })
            .getWorkoutIntervalCount({ onDataReceived: (value) => {
                if (this.trainingData.workoutIntervalCount != value) {
                    this.trainingData.workoutIntervalCount = value;
                    changed = true;
                }
            } })
            .getWorkoutIntervalType({ onDataReceived: (value) => {
                if (this.trainingData.intervalType != value) {
                    this.trainingData.intervalType = value;
                    changed = true;
                }
            } })
            .getWorkoutIntervalRestTime({ onDataReceived: (value) => {
                if (this.trainingData.restTime != value) {
                    this.trainingData.restTime = value;
                    changed = true;
                }
            } })
            .getWorkTime({ onDataReceived: (value) => {
                duration = value;
            } })
            .getWorkDistance({ onDataReceived: (value) => {
                distance = value;
            } })
            .getWork({ onDataReceived: (value) => {
                actualTime = value;
            } })
            .getHorizontal({ onDataReceived: (value) => {
                actualDistance = value;
            } })
            .send()
            .then(() => {
            /* console.log({
                 duration:duration,
                 distance:distance,
                 actualTime:actualTime,
                 actualDistance:actualDistance,
                 workoutState:this.trainingData.workoutState
             });*/
            //total time and distance can be changed because the rower is rowing.
            //the work time and work distance should be 0 for initial change
            if (this.strokeState <= 1 /* StrokeState.waitingForWheelToAccelerateState */ &&
                actualDistance == 0) {
                //we are here just before the rower starts, if there are still values
                //of the previous race, then reset
                if (this._nSPM != 0) {
                    this.resetStartRowing();
                    strokeDataChanged = true;
                }
                var durationRound = Math.round(duration);
                if (this.trainingData.duration != durationRound) {
                    this.trainingData.duration = durationRound;
                    changed = true;
                }
                var distanceRound = Math.round(distance);
                if (this.trainingData.distance != distanceRound) {
                    this.trainingData.distance = distanceRound;
                    changed = true;
                }
            }
            //if (_trainingData.workoutState==wsWorkoutLogged) {
            //    _trainingData.endDuration=_trainingData.endDuration;
            //}
            if (this.trainingData.workoutState == 12 /* WorkoutState.workoutLogged */ &&
                ((this.trainingData.endDuration === 0) &&
                    (this.trainingData.endDistance === 0))) {
                //otherwise the work time does not reflect the last time and distance
                if (this.trainingData.workoutType >= 2 /* WorkoutType.fixedDistanceNoAplits */ &&
                    this.trainingData.workoutType <= 5 /* WorkoutType.fixedTimeSplits */) {
                    if (this.trainingData.duration && this.trainingData.duration > 0) { //doing an fixed time
                        this.strokeData.workTime = this.trainingData.duration;
                        this.strokeData.workDistance = distance;
                        //this.strokeData.time=duration;
                        this.strokeData.distance = distance;
                        this.trainingData.endDistance = distance;
                        this.trainingData.endDuration = this.trainingData.duration;
                        //console.log("Fixed time Send stroke state and training");
                    }
                    else if (this.trainingData.distance > 0) { //doing a fixed distance
                        this.strokeData.workTime = duration;
                        this.strokeData.workDistance = 0;
                        //this.strokeData.time=duration;
                        this.strokeData.distance = distance;
                        this.trainingData.endDistance = this.trainingData.distance;
                        this.trainingData.endDuration = duration;
                        //console.log("Fixed distance Send stroke state and training");
                    }
                    strokeDataChanged = true; //send the updated last end time/ duration to the server
                }
                changed = true;
            }
            if (this.trainingData.workoutState != 12 /* WorkoutState.workoutLogged */ &&
                (this.trainingData.endDistance || this.trainingData.endDistance != 0 ||
                    this.trainingData.endDuration != 0 || this.trainingData.endDuration)) {
                this.trainingData.endDistance = 0;
                this.trainingData.endDuration = 0;
                changed = true;
            }
            if (strokeDataChanged)
                this._strokeDataEvent.pub(this.strokeData);
            if (changed)
                this.trainingDataEvent.pub(this.trainingData);
        });
    }
    resetStartRowing() {
        //reset the averages
        this._nSPM = 0;
        this._nSPMReads = 0;
        this.strokeData.dragFactor = 0;
        //this.strokeData.workDistance =0 ; 
        //this.strokeData.workTime =0;
        this.strokeData.splitTime = 0;
        this.strokeData.power = 0;
        this.strokeData.strokesPerMinuteAverage = 0;
        this.strokeData.strokesPerMinute = 0;
        this.strokeData.distance = 0;
        //this.strokeData.time =0;
        this.strokeData.totCalories = 0; // accumulated calories burned  CSAFE_GETCALORIES_CMD
        this.strokeData.caloriesPerHour = 0; // calories/Hr derived from pace (GETPACE)
        this.strokeData.heartRate = 0;
    }
}
exports.PerformanceMonitorUsb = PerformanceMonitorUsb;
