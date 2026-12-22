import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetDisplayUnits extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the display units (time/meters, pace, watts, caloric burn rate, calories) */
        getDisplayUnits(params: ICommandGetDisplayUnits): IBuffer;
    }
}
