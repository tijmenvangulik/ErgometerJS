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
import * as usb from "./usb/index.js";
import * as pubSub from "./pubsub.js";
import type * as csafe from "./csafe/index.js";
import { IntervalType, StrokeState, WorkoutState, WorkoutType } from "./typedefinitions.js";
import { PerformanceMonitorBase } from "./performancemonitorBase.js";
export declare class UsbDevice {
    vendorId: number;
    productId: number;
    productName: string;
    serialNumber: string;
}
export type UsbDevices = UsbDevice[];
export interface StrokeStateChangedEvent extends pubSub.ISubscription {
    (oldState: StrokeState, newState: StrokeState, duration: number): void;
}
export interface TrainingDataEvent extends pubSub.ISubscription {
    (data: TrainingData): void;
}
export interface StrokeDataEvent extends pubSub.ISubscription {
    (data: StrokeData): void;
}
export declare class StrokeData {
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
export declare class TrainingData {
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
export declare class PerformanceMonitorUsb extends PerformanceMonitorBase {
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
