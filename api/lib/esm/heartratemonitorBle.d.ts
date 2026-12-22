import * as ble from "./ble/index.js";
import * as pubSub from "./pubsub.js";
import { MonitorBase, type ErrorHandler } from "./monitorBase.js";
import type { DeviceInfo } from "./performancemonitorBle.js";
export interface HeartRateDeviceInfo {
    connected: boolean;
    name: string;
    address: string;
    quality: number;
}
export interface HeartRateData {
    heartRate?: number;
    rrIntervals?: number[];
    energyExpended?: number;
    contactDetected?: boolean;
}
export interface HeartRateDataEvent extends pubSub.ISubscription {
    (data: HeartRateData): void;
}
export declare class HeartRateMonitorBle extends MonitorBase {
    private _driver;
    private _deviceInfo;
    private _devices;
    private _heartRateDataEvent;
    get driver(): ble.IDriver;
    get heartRateDataEvent(): pubSub.Event<HeartRateDataEvent>;
    protected initialize(): void;
    private checkInitDriver;
    private initDriver;
    disconnect(): void;
    get deviceInfo(): HeartRateDeviceInfo;
    private _registeredGuids;
    currentDriverIsWebBlueTooth(): boolean;
    /**
         *
         * @param device
         */
    protected removeDevice(device: DeviceInfo): void;
    /**
     *
     * @param device
     */
    protected addDevice(device: DeviceInfo): void;
    /**
     *
     * @param name
     * @returns {DeviceInfo}
     */
    protected findDevice(name: string): DeviceInfo;
    /**
     *
     */
    stopScan(): void;
    /**
     * Scan for device use the deviceFound to connect .
     * @param deviceFound
     */
    startScan(deviceFound: (device: HeartRateDeviceInfo) => boolean, errorFn?: ErrorHandler): Promise<void>;
    /**
     * connect to a specific device. This should be a PM5 device which is found by the startScan. You can
     * only call this function after startScan is called. Connection to a device will stop the scan.
     * @param deviceName
     */
    connectToDevice(deviceName: string): Promise<void>;
    protected deviceConnected(): void;
    protected handleDataHeartRate(data: ArrayBuffer): void;
}
