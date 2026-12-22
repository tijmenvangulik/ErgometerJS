import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetDisplayType extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the display type (standard, force velocity, pace boat, per stroke, simple, target) */
        getDisplayType(params: ICommandGetDisplayType): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetDisplayType, number>("getDisplayType",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_DISPLAYTYPE,
    (data) => { return data.getUint8(0); });
