import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandSetDateTimeParams extends ICommandParamsBase {
    value: Date;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** set the clock of the monitor */
        setDateTime(params: ICommandSetDateTimeParams): IBuffer;
    }
}
