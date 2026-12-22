import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetLanguageType extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the language of the monitor */
        getLanguageType(params: ICommandGetLanguageType): IBuffer;
    }
}
