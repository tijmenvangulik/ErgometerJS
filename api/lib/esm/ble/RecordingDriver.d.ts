/**
 * Created by tijmen on 16-02-16.
 */
import type { IDevice, IDriver, IFoundFunc } from "./Driver.js";
import type { MonitorBase } from "../monitorBase.js";
export interface IRecordDevice {
    address: string;
    name: string;
    rssi: number;
}
export interface IRecordCharacteristic {
    serviceUIID: string;
    characteristicUUID: string;
    data?: string;
}
export declare enum RecordingEventType {
    startScan = 0,
    scanFoundFn = 1,
    stopScan = 2,
    connect = 3,
    disconnectFn = 4,
    disconnect = 5,
    writeCharacteristic = 6,
    readCharacteristic = 7,
    enableNotification = 8,
    notificationReceived = 9,
    disableNotification = 10
}
export interface IRecordingItem {
    timeStamp: number;
    eventType: string;
    timeStampReturn?: number;
    data?: IRecordCharacteristic | IRecordDevice;
    error?: any;
}
export declare class RecordingDriver implements IDriver {
    private _realDriver;
    private _startTime;
    private _events;
    _performanceMonitor: MonitorBase;
    constructor(performanceMonitor: MonitorBase, realDriver: IDriver);
    protected getRelativeTime(): number;
    addRecording(eventType: RecordingEventType, data?: IRecordCharacteristic | IRecordDevice): IRecordingItem;
    get events(): IRecordingItem[];
    set events(value: IRecordingItem[]);
    clear(): void;
    startRecording(): void;
    protected recordResolveFunc(resolve: () => void, rec: IRecordingItem): () => void;
    protected recordResolveBufferFunc(resolve: (data: ArrayBuffer) => void, rec: IRecordingItem): (data: ArrayBuffer) => void;
    protected recordErrorFunc(reject: (e: any) => void, rec: IRecordingItem): (e: any) => void;
    startScan(foundFn?: IFoundFunc): Promise<void>;
    stopScan(): void;
    connect(device: IDevice, disconnectFn: () => void): Promise<void>;
    disconnect(): void;
    writeCharacteristic(serviceUIID: string, characteristicUUID: string, data: ArrayBufferView): Promise<void>;
    readCharacteristic(serviceUIID: string, characteristicUUID: string): Promise<ArrayBuffer>;
    enableNotification(serviceUIID: string, characteristicUUID: string, receive: (data: ArrayBuffer) => void): Promise<void>;
    disableNotification(serviceUIID: string, characteristicUUID: string): Promise<void>;
}
