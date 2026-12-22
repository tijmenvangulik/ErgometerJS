import type { IDevice, IDriver, IFoundFunc } from "./Driver.js";

export function available() {
    return typeof ble !== 'undefined' && typeof ble.connectedPeripheralsWithServices =="function";
}
/** @internal how long enableNotification waits for the plugin to confirm the notification, then it goes on as before */
export const NOTIFICATION_REGISTER_TIMEOUT = 2000;

export class DriverBleCentral implements IDriver {
    
    private _device : BLECentralPlugin.PeripheralDataExtended

    
    public connect(device : IDevice,disconnectFn : ()=>void) : Promise<void> {
        
        return new Promise<void>((resolve, reject) => {
            ble.connect(device.address, (periferalData)=>{
                this._device=periferalData;
                resolve();
                
            }, disconnectFn)
        })
    }
    constructor (private _scanServices : string[]) {}
    
    public disconnect() {
        ble.disconnect(this._device.id);
    }

    public startScan( foundFn? : IFoundFunc, retry=true ) : Promise<void> {
        
        return  new Promise<void>((resolve, reject) => {
            //work around ios problem that ble is not yet active
            //when the start scan is called, so wait a bit when an error happens 
            //and then retry, give an error when it ble is not enabled
            ble.isEnabled(()=>{
                ble.startScan(this._scanServices, (foundData)=>{
                    if (foundFn) foundFn({
                        address: foundData.id,
                        name: foundData.name,
                        rssi: foundData.rssi,
                        _internalDevice:foundData
                    });
                    
                } ,reject);                
               resolve();
               },(err)=>{
                if (retry) {
                    setTimeout(()=>{
                        this.startScan(foundFn,false).then(resolve).catch(reject);
                    },1000);
                }
                else reject("Can not start scan, Bluetooth is not enabled. Please activate blue tooth.  ("+err+")");
               
               }
            );
        });
    }
    public stopScan() : Promise<void> {
        return ble.withPromises.stopScan();
    }
    public writeCharacteristic(serviceUIID : string,characteristicUUID:string, data:ArrayBufferView) : Promise<void> {
        return ble.withPromises.write(this._device.id, serviceUIID, characteristicUUID, data.buffer);

    }

    public readCharacteristic(serviceUIID : string,characteristicUUID:string) : Promise<ArrayBuffer> {
        return ble.withPromises.read(this._device.id, serviceUIID, characteristicUUID);
    }

    public enableNotification(serviceUIID : string,characteristicUUID:string, receive:(data:ArrayBuffer) =>void) : Promise<void> {
        //plugin 1.5.0 and later have a 6th parameter (options): with emitOnRegistered it tells when the notification is on
        if (ble.startNotification.length<6) {
            //older plugins can not tell when the notification is on, so resolve directly (as it always did)
            return new Promise<void>((resolve, reject) => {
                console.trace("enableNotification "+characteristicUUID)
                ble.startNotification(this._device.id, serviceUIID, characteristicUUID, receive,reject);
            
                //console.log("resolved enableNotification"+characteristicUUID);
                resolve(); 
    
            })
        }
        return new Promise<void>((resolve, reject) => {
            console.trace("enableNotification "+characteristicUUID)
            var done=false;
            var finish=(error? : any)=>{
                if (done) return;
                done=true;
                clearTimeout(timer);
                if (typeof error!=="undefined") reject(error)
                else resolve();
            }
            //when the plugin does not confirm in time, go on as before: resolve (an error after this is ignored)
            var timer=setTimeout(()=>finish(),NOTIFICATION_REGISTER_TIMEOUT);
            ble.startNotification(this._device.id, serviceUIID, characteristicUUID,
                (data : ArrayBuffer | string)=>{
                    finish(); //registered, or data which also proves it
                    if (data!=="registered") receive(data as ArrayBuffer);
                },
                (error)=>finish(typeof error==="undefined"?"enableNotification failed for "+characteristicUUID:error),
                { emitOnRegistered: true });
        })
    }

    public disableNotification(serviceUIID : string,characteristicUUID:string) : Promise<void> {
        //console.trace("disableNotification "+characteristicUUID);
        return ble.withPromises.stopNotification(this._device.id, serviceUIID, characteristicUUID)
        
    }

}
