import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetDisplayType extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the display type (standard, force velocity, pace boat, per stroke, simple, target) */
        getDisplayType(params: ICommandGetDisplayType): IBuffer;
    }
}
