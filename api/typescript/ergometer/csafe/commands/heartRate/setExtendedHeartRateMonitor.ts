import * as defs from "../../typedefinitions.js";
import { registerStandardProprietarySetData, uint32ToBytesMSB, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandSetExtendedHeartRateMonitorParams extends ICommandParamsBase {
    manufacturerId: number;
    deviceType: number;
    deviceNumber: number;   //4 byte belt id
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** pair a heart rate belt with the monitor */
        setExtendedHeartRateMonitor(params: ICommandSetExtendedHeartRateMonitorParams): IBuffer;
    }
}

registerStandardProprietarySetData<ICommandSetExtendedHeartRateMonitorParams>("setExtendedHeartRateMonitor",
    defs.PM_LONG_PUSH_DATA_CMDS.PM_SET_EXTENDED_HRM,
    (params) => { return [params.manufacturerId, params.deviceType].concat(uint32ToBytesMSB(params.deviceNumber)); });
