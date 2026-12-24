import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetHardwareVersion extends ICommandParamsBase {
    onDataReceived: (value: string) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The hardware version of the PM, as text.
         *
         * Command: CSAFE_PM_GET_HW_VERSION (0x81), C2 proprietary, sent in the CSAFE_GETPMCFG_CMD (0x7E) wrapper.
         * Response: 16 bytes hardware version, most significant byte first.
         */
        getHardwareVersion(params: ICommandGetHardwareVersion): IBuffer;
    }
}
