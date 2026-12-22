/**
 * Created by tijmen on 17-07-16.
 */
/**
 * Created by tijmen on 01-02-16.
 */
import type { IDevice, IDriver, IFoundFunc } from "./Driver.js";
import { type MonitorBase } from "../monitorBase.js";
export declare function hasWebBlueTooth(): boolean;
export declare class DriverWebBlueTooth implements IDriver {
    private _performanceMonitor;
    private _scanServices;
    private _scanOptionalServices;
    private _device;
    private _server;
    private _disconnectFn;
    private _listenerMap;
    private _listerCharacteristicMap;
    constructor(_performanceMonitor: MonitorBase, _scanServices: string[], _scanOptionalServices: string[]);
    private getCharacteristic;
    private onDisconnected;
    private clearConnectionVars;
    connect(device: IDevice, disconnectFn: () => void): Promise<void>;
    disconnect(): void;
    startScan(foundFn?: IFoundFunc): Promise<void>;
    stopScan(): Promise<void>;
    writeCharacteristic(serviceUIID: string, characteristicUUID: string, data: ArrayBufferView): Promise<void>;
    readCharacteristic(serviceUIID: string, characteristicUUID: string): Promise<ArrayBuffer>;
    private onCharacteristicValueChanged;
    enableNotification(serviceUIID: string, characteristicUUID: string, receive: (data: ArrayBuffer) => void): Promise<void>;
    disableNotification(serviceUIID: string, characteristicUUID: string): Promise<void>;
}
