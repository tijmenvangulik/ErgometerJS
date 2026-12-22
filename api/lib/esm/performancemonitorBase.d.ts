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
import * as csafe from "./csafe/index.js";
import * as pubSub from "./pubsub.js";
import { MonitorBase } from "./monitorBase.js";
import "./csafe/commands/index.js";
export interface SendBufferQueued {
    commandArray: number[];
    resolve: () => void;
    reject: (e: any) => void;
    rawCommandBuffer: csafe.IRawCommand[];
}
export interface ParsedCSafeCommand {
    command: number;
    detailCommand: number;
    data: Uint8Array;
}
export declare enum FrameState {
    initial = 0,
    statusByte = 1,
    parseCommand = 2,
    parseCommandLength = 3,
    parseDetailCommand = 4,
    parseDetailCommandLength = 5,
    parseCommandData = 6
}
export interface PowerCurveEvent extends pubSub.ISubscription {
    (data: number[]): void;
}
export declare class WaitResponseBuffer implements csafe.IResponseBuffer {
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
export declare const CSAFE_TIME_OUT_ERROR = "Time out buffer";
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
export declare class PerformanceMonitorBase extends MonitorBase {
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
