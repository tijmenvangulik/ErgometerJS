import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetHeartRateState extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The heart rate state.
         *
         * Command: CSAFE_PM_GET_HEARTRATESTATE (0xC3), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0, heart rate state. The spec does not list the values.
         */
        getHeartRateState(params: ICommandGetHeartRateState): IBuffer;
    }
}
