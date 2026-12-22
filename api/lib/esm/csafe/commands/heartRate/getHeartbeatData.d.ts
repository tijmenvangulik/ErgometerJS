import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetHeartbeatData extends ICommandParamsBase {
    blockLength?: number;
    onDataReceived: (value: number[]) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the heart beat samples recorded since the last read (16 bit values) */
        getHeartbeatData(params: ICommandGetHeartbeatData): IBuffer;
    }
}
