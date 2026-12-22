import * as defs from "../../typedefinitions.js";
import { registerStandardProprietaryGetConfig, type IBuffer, type ICommandParamsBase } from "../../command_core.js";

export interface ICommandGetOperationalState extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /** the operational state of the monitor (reset, ready, workout, warmup, race, power off ...) */
        getOperationalState(params: ICommandGetOperationalState): IBuffer;
    }
}

registerStandardProprietaryGetConfig<ICommandGetOperationalState, number>("getOperationalState",
    defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_OPERATIONALSTATE,
    (data) => { return data.getUint8(0); });
