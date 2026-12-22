import { type ICommandParamsBase } from "../../command_core.js";
import type { IDistance } from "../workout/getDistance.js";
export interface ICommandGetOdometer extends ICommandParamsBase {
    onDataReceived: (value: IDistance) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the total distance the machine has done during its life time */
        getOdometer(params: ICommandGetOdometer): IBuffer;
    }
}
