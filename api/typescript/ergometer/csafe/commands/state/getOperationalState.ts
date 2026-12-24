import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetOperationalState extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The operational state of the PM.
         *
         * Command: CSAFE_PM_GET_OPERATIONALSTATE (0x8F), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: byte 0: 0 reset, 1 ready, 2 workout, 3 warm-up, 4 race, 5 power off, 6 pause,
         * 7 invoke boot loader, 8 power off ship, 9 idle charge, 10 idle, 11 manufacturing test,
         * 12 firmware update, 13 drag factor, 100 drag factor calibration.
         */
        getOperationalState(params: ICommandGetOperationalState): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetOperationalState, number>("getOperationalState",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_OPERATIONALSTATE,
    (data) => { return data.getUint8(0); });
