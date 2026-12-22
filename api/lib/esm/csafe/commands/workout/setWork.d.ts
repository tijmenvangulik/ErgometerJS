import type { ICommandTimeParams } from "../monitor/setTime.js";
declare module "../../command_core.js" {
    interface IBuffer {
        setWork(params: ICommandTimeParams): IBuffer;
    }
}
