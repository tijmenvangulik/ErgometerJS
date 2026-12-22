import type { Devices, DisconnectFunc, IDevice, IDriver } from "./Driver.js";
export declare class DeviceWebHid implements IDevice {
    private _disconnect;
    private _onError;
    private _deviceInfo;
    vendorId: number;
    productId: number;
    productName: string;
    serialNumber: string;
    constructor(deviceInfo: any);
    callError(err: any): void;
    private disconnected;
    private received;
    private _receiveData;
    open(disconnect: DisconnectFunc, error: (err: any) => void, receiveData: (data: DataView) => void): Promise<void>;
    private detachDisconnect;
    close(): Promise<void>;
    sendData(data: ArrayBuffer): Promise<void>;
    private receivedReport;
}
export declare class DriverWebHid implements IDriver {
    requestDevics(): Promise<Devices>;
}
