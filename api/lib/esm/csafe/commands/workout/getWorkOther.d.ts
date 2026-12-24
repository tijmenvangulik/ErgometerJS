import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetWorkOther extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The work other value (calories or watt minutes for those workout types).
         *
         * Command: CSAFE_PM_GET_WORKOTHER (0xE9), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: bytes 0-3, work other (most significant byte first). The spec does not describe it.
         */
        getWorkOther(params: ICommandGetWorkOther): IBuffer;
    }
}
