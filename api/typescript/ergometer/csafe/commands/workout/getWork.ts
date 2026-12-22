import * as defs from "../../typedefinitions.js";
import { registerStandardShortGet, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetWork extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        getWork(params: ICommandParamsBase): IBuffer;
    }
}

//public short command (hours, minutes, seconds). Not in the SETUSERCFG1 wrapper: there 0xA0 is PM_GET_WORKTIME
registerStandardShortGet<ICommandGetWork, number>("getWork",
    defs.SHORT_DATA_CMDS.GETTWORK_CMD,
    data=>{
        var result=data.getUint8(0)*60*60+
           data.getUint8(1)*60+
           data.getUint8(2);
        return result*1000;
    });
