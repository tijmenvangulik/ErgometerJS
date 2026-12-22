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
exports.MonitorBase = exports.MonitorConnectionState = exports.LogLevel = void 0;
const pubSub = require("./pubsub.js");
var LogLevel;
(function (LogLevel) {
    LogLevel[LogLevel["error"] = 0] = "error";
    LogLevel[LogLevel["info"] = 1] = "info";
    LogLevel[LogLevel["debug"] = 2] = "debug";
    LogLevel[LogLevel["trace"] = 3] = "trace";
})(LogLevel || (exports.LogLevel = LogLevel = {}));
var MonitorConnectionState;
(function (MonitorConnectionState) {
    MonitorConnectionState[MonitorConnectionState["inactive"] = 0] = "inactive";
    MonitorConnectionState[MonitorConnectionState["deviceReady"] = 1] = "deviceReady";
    MonitorConnectionState[MonitorConnectionState["scanning"] = 2] = "scanning";
    MonitorConnectionState[MonitorConnectionState["connecting"] = 3] = "connecting";
    MonitorConnectionState[MonitorConnectionState["connected"] = 4] = "connected";
    MonitorConnectionState[MonitorConnectionState["servicesFound"] = 5] = "servicesFound";
    MonitorConnectionState[MonitorConnectionState["readyForCommunication"] = 6] = "readyForCommunication";
})(MonitorConnectionState || (exports.MonitorConnectionState = MonitorConnectionState = {}));
class MonitorBase {
    /**
    * By default it the logEvent will return errors if you want more debug change the log level
    * @returns {LogLevel}
    */
    get logEvent() {
        return this._logEvent;
    }
    constructor() {
        this._logEvent = new pubSub.Event();
        this._logLevel = LogLevel.error;
        this._connectionStateChangedEvent = new pubSub.Event();
        this._connectionState = MonitorConnectionState.inactive;
        this.initialize();
    }
    initialize() {
    }
    get logLevel() {
        return this._logLevel;
    }
    /**
     * By default it the logEvent will return errors if you want more debug change the log level
     * @param value
     */
    set logLevel(value) {
        this._logLevel = value;
    }
    disconnect() {
    }
    /**
     * read the current connection state
     * @returns {MonitorConnectionState}
     */
    get connectionState() {
        return this._connectionState;
    }
    connected() {
    }
    /**
     * event which is called when the connection state is changed. For example this way you
     * can check if the device is disconnected.
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<ConnectionStateChangedEvent>}
     */
    get connectionStateChangedEvent() {
        return this._connectionStateChangedEvent;
    }
    debugInfo(info) {
        if (this.logLevel >= LogLevel.debug)
            this.logEvent.pub(info, LogLevel.debug);
    }
    /**
     *
     * @param info
     */
    showInfo(info) {
        if (this.logLevel >= LogLevel.info)
            this.logEvent.pub(info, LogLevel.info);
    }
    /**
     * Print debug info to console and application UI.
     * @param info
     */
    traceInfo(info) {
        if (this.logLevel >= LogLevel.trace)
            this.logEvent.pub(info, LogLevel.trace);
    }
    /**
     * call the global error hander and call the optional error handler if given
     * @param error
     */
    handleError(error, errorFn) {
        if (this.logLevel >= LogLevel.error)
            this.logEvent.pub(error, LogLevel.error);
        if (errorFn)
            errorFn(error);
    }
    /**
     * Get an error function which adds the errorDescription to the error ,cals the global and an optional local funcion
     * @param errorDescription
     * @param errorFn
     */
    getErrorHandlerFunc(errorDescription, errorFn) {
        return (e) => {
            this.handleError(errorDescription + ':' + e.toString(), errorFn);
        };
    }
    beforeConnected() {
    }
    /**
     *
     * @param value
     */
    changeConnectionState(value) {
        if (this._connectionState != value) {
            var oldValue = this._connectionState;
            this._connectionState = value;
            if (value == MonitorConnectionState.connected) {
                this.beforeConnected();
            }
            this.connectionStateChangedEvent.pub(oldValue, value);
            if (value == MonitorConnectionState.connected) {
                this.connected();
            }
        }
    }
}
exports.MonitorBase = MonitorBase;
