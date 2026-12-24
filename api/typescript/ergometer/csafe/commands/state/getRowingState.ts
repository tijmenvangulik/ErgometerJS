import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";
import type { RowingState } from "../../../typedefinitions.js";

export interface ICommandGetRowingState extends ICommandParamsBase {
    onDataReceived: (value: RowingState) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Is the user rowing (active) or not (inactive).
         *
         * Command: CSAFE_PM_GET_ROWINGSTATE (0x93), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0: 0 inactive, 1 active.
         */
        getRowingState(params: ICommandGetRowingState): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetRowingState, RowingState>("getRowingState",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_ROWINGSTATE,
    (data) => { return data.getUint8(0); });
