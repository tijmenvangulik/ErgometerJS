import type { Devices, DisconnectFunc, IDevice, IDriver } from "./Driver.js";
export declare class DeviceNodeHid implements IDevice {
    private _disconnect;
    private _onError;
    private _deviceInfo;
    private _hid;
    vendorId: number;
    productId: number;
    productName: string;
    serialNumber: string;
    constructor(deviceInfo: any);
    callError(err: any): void;
    private _receiveData;
    open(disconnect: DisconnectFunc, error: (err: any) => void, receiveData: (data: DataView) => void): Promise<void>;
    close(): Promise<void>;
    sendData(data: ArrayBuffer): Promise<void>;
    readData(): void;
}
export declare class DriverNodeHid implements IDriver {
    requestDevics(): Promise<Devices>;
}
