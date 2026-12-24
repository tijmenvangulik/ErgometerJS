import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandGetStrokeRateState extends ICommandParamsBase {
    onDataReceived: (value: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The stroke rate state.
         *
         * Command: CSAFE_PM_GET_STROKERATESTATE (0xC0), C2 proprietary, sent in the CSAFE_GETPMDATA_CMD (0x7F) wrapper.
         * Response: byte 0: 0 idle, 1 steady, 2 increasing, 3 decreasing.
         */
        getStrokeRateState(params: ICommandGetStrokeRateState): IBuffer;
    }
}
