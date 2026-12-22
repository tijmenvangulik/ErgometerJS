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
export interface ErrorHandler {
    (e: any): void;
}
export declare enum LogLevel {
    error = 0,
    info = 1,
    debug = 2,
    trace = 3
}
export interface LogEvent extends pubSub.ISubscription {
    (text: string, logLevel: LogLevel): void;
}
export declare enum MonitorConnectionState {
    inactive = 0,
    deviceReady = 1,
    scanning = 2,
    connecting = 3,
    connected = 4,
    servicesFound = 5,
    readyForCommunication = 6
}
export interface ConnectionStateChangedEvent extends pubSub.ISubscription {
    (oldState: MonitorConnectionState, newState: MonitorConnectionState): void;
}
export declare class MonitorBase {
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
