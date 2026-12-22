import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetWorkOther extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the work other value (calories or watt minutes for those workout types) */
        getWorkOther(params: ICommandGetWorkOther): IBuffer;
    }
}
