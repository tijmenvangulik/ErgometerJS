import type { Devices, DisconnectFunc, IDevice, IDriver } from "./Driver.js";
export declare class DeviceCordovaHid implements IDevice {
    private _device;
    private _disconnect;
    private _onError;
    vendorId: number;
    productId: number;
    productName: string;
    serialNumber: string;
    constructor(device: any);
    callError(err: any): void;
    private disconnected;
    private _receiveData;
    open(disconnect: DisconnectFunc, error: (err: any) => void, receiveData: (data: DataView) => void): Promise<void>;
    close(): Promise<void>;
    sendData(data: ArrayBuffer): Promise<void>;
}
export declare class DriverCordovaHid implements IDriver {
    requestDevics(): Promise<Devices>;
}
