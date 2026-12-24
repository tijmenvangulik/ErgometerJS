import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetDisplayType extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The display type of the workout screen.
         *
         * Command: CSAFE_PM_GET_DISPLAYTYPE (0x8A), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0: 0 standard, 1 force/velocity curve, 2 pace boat, 3 per stroke,
         * 4 simple (large format), 5 target.
         */
        getDisplayType(params: ICommandGetDisplayType): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetDisplayType, number>("getDisplayType",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_DISPLAYTYPE,
    (data) => { return data.getUint8(0); });
