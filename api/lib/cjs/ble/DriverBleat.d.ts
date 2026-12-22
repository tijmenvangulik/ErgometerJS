/**
 * Created by tijmen on 01-02-16.
 */
import type { IDevice, IDriver, IFoundFunc } from "./Driver.js";
export declare class DriverBleat implements IDriver {
    private _device;
    private getCharacteristic;
    connect(device: IDevice, disconnectFn: () => void): Promise<void>;
    disconnect(): void;
    startScan(foundFn?: IFoundFunc): Promise<void>;
    stopScan(): Promise<void>;
    writeCharacteristic(serviceUIID: string, characteristicUUID: string, data: ArrayBufferView): Promise<void>;
    readCharacteristic(serviceUIID: string, characteristicUUID: string): Promise<ArrayBuffer>;
    enableNotification(serviceUIID: string, characteristicUUID: string, receive: (data: ArrayBuffer) => void): Promise<void>;
    disableNotification(serviceUIID: string, characteristicUUID: string): Promise<void>;
}
