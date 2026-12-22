import type { IDevice, IDriver, IFoundFunc } from "./Driver.js";
export declare function available(): boolean;
export declare class DriverBleCentral implements IDriver {
    private _scanServices;
    private _device;
    connect(device: IDevice, disconnectFn: () => void): Promise<void>;
    constructor(_scanServices: string[]);
    disconnect(): void;
    startScan(foundFn?: IFoundFunc, retry?: boolean): Promise<void>;
    stopScan(): Promise<void>;
    writeCharacteristic(serviceUIID: string, characteristicUUID: string, data: ArrayBufferView): Promise<void>;
    readCharacteristic(serviceUIID: string, characteristicUUID: string): Promise<ArrayBuffer>;
    enableNotification(serviceUIID: string, characteristicUUID: string, receive: (data: ArrayBuffer) => void): Promise<void>;
    disableNotification(serviceUIID: string, characteristicUUID: string): Promise<void>;
}
