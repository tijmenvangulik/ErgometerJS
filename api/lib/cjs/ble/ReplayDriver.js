"use strict";
/**
 * Created by tijmen on 18-02-16.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReplayDriver = void 0;
const utils = require("../utils.js");
const RecordingDriver_js_1 = require("./RecordingDriver.js");
const monitorBase_js_1 = require("../monitorBase.js");
class ReplayDriver {
    getRelativeTime() {
        return utils.getTime() - this._startTime;
    }
    constructor(performanceMonitor, realDriver) {
        this._events = [];
        this._eventCallBackMethods = [];
        this._eventCallbacks = [];
        this._playing = false;
        this._eventIndex = 0;
        this._checkQueueTimerId = null;
        this._performanceMonitor = performanceMonitor;
        this._realDriver = realDriver;
    }
    get events() {
        return this._events;
    }
    isCallBack(eventType) {
        return (eventType == RecordingDriver_js_1.RecordingEventType.scanFoundFn ||
            eventType == RecordingDriver_js_1.RecordingEventType.disconnectFn ||
            eventType == RecordingDriver_js_1.RecordingEventType.notificationReceived);
    }
    isSameEvent(event1, event2) {
        var result = event1.eventType == event2.eventType;
        if (result && utils.isDefined(event1.data) && utils.isDefined(event2.data) && event1.data && event2.data) {
            let data1 = event1.data;
            let data2 = event2.data;
            if (result && (utils.isDefined(data1.serviceUIID) || utils.isDefined(data2.serviceUIID)))
                result = data1.serviceUIID == data2.serviceUIID;
            if (result && (utils.isDefined(data1.characteristicUUID) || utils.isDefined(data2.characteristicUUID)))
                result = data1.characteristicUUID == data2.characteristicUUID;
        }
        return result;
    }
    runEvent(event, queuedEvent) {
        if (this._performanceMonitor.logLevel >= monitorBase_js_1.LogLevel.trace)
            this._performanceMonitor.traceInfo("run event:" + JSON.stringify(event));
        if (event.error) {
            queuedEvent.reject(event.error);
        }
        else {
            var data = null;
            if (event.data) {
                data = event.data;
                var eventType = RecordingDriver_js_1.RecordingEventType[event.eventType];
                if (eventType == RecordingDriver_js_1.RecordingEventType.readCharacteristic ||
                    eventType == RecordingDriver_js_1.RecordingEventType.notificationReceived) {
                    data = utils.hexStringToTypedArray(data.data).buffer;
                }
            }
            if (queuedEvent.resolve) {
                try {
                    if (data)
                        queuedEvent.resolve(data);
                    else
                        queuedEvent.resolve();
                }
                catch (e) {
                    //do not let it stop on replay errors, just continue and log
                    this._performanceMonitor.handleError("Error: while replaying event" + e);
                }
            }
        }
    }
    runTimedEvent(event, queuedEvent) {
        setTimeout(() => {
            this.runEvent(event, queuedEvent);
        }, queuedEvent.timeStamp - event.timeStamp);
    }
    removeEvent(i) {
        this._events.splice(i, 1);
    }
    checkQueue() {
        var keepChecking = true;
        while (keepChecking && this._events.length > 0 && this._events[0].timeStamp <= this.getRelativeTime()) {
            keepChecking = false; //by default do not keep on checking
            var event = this._events[0];
            if (this.isCallBack(RecordingDriver_js_1.RecordingEventType[event.eventType])) {
                //run call backs directly on the given time
                if (event.timeStamp <= this.getRelativeTime()) {
                    var found = false;
                    this._eventCallbacks.forEach((callbackEvent) => {
                        if (this.isSameEvent(event, callbackEvent)) {
                            this.runEvent(event, callbackEvent);
                            keepChecking = true;
                            found = true;
                        }
                    });
                    if (found)
                        this.removeEvent(0);
                }
            }
            else {
                if (this._eventCallBackMethods.length > 0) {
                    for (var i = 0; i < this._eventCallBackMethods.length; i++) {
                        var eventQueued = this._eventCallBackMethods[i];
                        if (this.isSameEvent(eventQueued, event)) {
                            this._eventCallBackMethods.splice(i, 1);
                            this.removeEvent(0);
                            keepChecking = true;
                            if (event.timeStamp <= eventQueued.timeStamp)
                                this.runEvent(event, eventQueued);
                            else
                                this.runTimedEvent(event, eventQueued);
                            break;
                        }
                    }
                }
            }
        }
        if (this._events.length > 0) {
            let event = this._events[0];
            this.timeNextCheck(event.timeStamp);
        }
        this.checkAllEventsProcessd();
    }
    checkAllEventsProcessd() {
        var allDone = (this.events.length == 0) && (this._eventCallBackMethods.length == 0);
        if (allDone && this.playing) {
            this.playing = false;
        }
        return allDone;
    }
    timeNextCheck(timeStamp) {
        if (this._checkQueueTimerId) {
            window.clearTimeout(this._checkQueueTimerId);
            this._checkQueueTimerId = null;
        }
        var duration = 0;
        if (timeStamp) {
            duration = this.getRelativeTime() - timeStamp;
            if (duration == 0)
                duration = 100;
        }
        this._checkQueueTimerId = setTimeout(() => {
            this.checkQueue();
        }, duration);
    }
    addEvent(eventType, isMethod, resolve, reject, serviceUIID, characteristicUUID) {
        var event = {
            timeStamp: this.getRelativeTime(),
            eventType: RecordingDriver_js_1.RecordingEventType[eventType]
        };
        if (resolve)
            event.resolve = resolve;
        if (reject)
            event.reject = reject;
        if (serviceUIID || characteristicUUID) {
            var data = {
                serviceUIID: serviceUIID,
                characteristicUUID: characteristicUUID
            };
            event.data = data;
        }
        if (isMethod) {
            this._eventCallBackMethods.push(event);
        }
        else {
            this._eventCallbacks.push(event);
            this.timeNextCheck();
        }
    }
    replay(events) {
        this._playing = false;
        this._startTime = utils.getTime();
        this._events = events;
        this._eventIndex = 0;
        this.playing = true;
    }
    get playing() {
        return this._playing;
    }
    set playing(value) {
        if (this._playing != value) {
            this._playing = value;
            if (!value) {
                this._eventCallBackMethods = [];
                this._eventCallbacks = [];
                this._performanceMonitor.disconnect();
            }
        }
    }
    /*protected  playEvent(event : IRecordingItem) : Promise<void> {

            var timeDiff = event.timeStamp-event.timeStampReturn;
            if (event.error)  setTimeout(reject, timeDiff)
            else setTimeout(resolve, timeDiff);
    }  */
    startScan(foundFn) {
        this.addEvent(RecordingDriver_js_1.RecordingEventType.scanFoundFn, false, foundFn);
        return new Promise((resolve, reject) => {
            this.addEvent(RecordingDriver_js_1.RecordingEventType.startScan, true, resolve, reject);
        });
    }
    stopScan() {
        this.addEvent(RecordingDriver_js_1.RecordingEventType.stopScan, true);
    }
    connect(device, disconnectFn) {
        this.addEvent(RecordingDriver_js_1.RecordingEventType.disconnectFn, false, disconnectFn);
        return new Promise((resolve, reject) => {
            this.addEvent(RecordingDriver_js_1.RecordingEventType.connect, true, resolve, reject);
        });
    }
    disconnect() {
        this.addEvent(RecordingDriver_js_1.RecordingEventType.disconnect, true);
    }
    writeCharacteristic(serviceUIID, characteristicUUID, data) {
        return new Promise((resolve, reject) => {
            this.addEvent(RecordingDriver_js_1.RecordingEventType.writeCharacteristic, true, resolve, reject, serviceUIID, characteristicUUID);
        });
    }
    readCharacteristic(serviceUIID, characteristicUUID) {
        return new Promise((resolve, reject) => {
            this.addEvent(RecordingDriver_js_1.RecordingEventType.readCharacteristic, true, resolve, reject, serviceUIID, characteristicUUID);
        });
    }
    enableNotification(serviceUIID, characteristicUUID, receive) {
        this.addEvent(RecordingDriver_js_1.RecordingEventType.notificationReceived, false, receive, null, serviceUIID, characteristicUUID);
        return new Promise((resolve, reject) => {
            this.addEvent(RecordingDriver_js_1.RecordingEventType.enableNotification, true, resolve, reject, serviceUIID, characteristicUUID);
        });
    }
    disableNotification(serviceUIID, characteristicUUID) {
        return new Promise((resolve, reject) => {
            this.addEvent(RecordingDriver_js_1.RecordingEventType.disableNotification, true, resolve, reject, serviceUIID, characteristicUUID);
        });
    }
}
exports.ReplayDriver = ReplayDriver;
