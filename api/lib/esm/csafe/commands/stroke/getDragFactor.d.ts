import { type ICommandParamsBase } from "../../command_core.js";
export interface ICommandDragFactor extends ICommandParamsBase {
    onDataReceived: (state: number) => void;
}
declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * The drag factor.
         *
         * Command: CSAFE_PM_GET_DRAGFACTOR (0xC1), C2 proprietary, sent in the CSAFE_SETUSERCFG1_CMD (0x1A) wrapper.
         * Response: byte 0, drag factor.
         */
        getDragFactor(params: ICommandDragFactor): IBuffer;
    }
}
