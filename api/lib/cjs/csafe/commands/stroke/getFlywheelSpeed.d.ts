import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetFlywheelSpeed extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the flywheel speed in rpm */
        getFlywheelSpeed(params: ICommandGetFlywheelSpeed): IBuffer;
    }
}
