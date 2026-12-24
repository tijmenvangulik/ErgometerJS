declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Move the public CSAFE state machine to the ready state.
         *
         * Command: CSAFE_GOREADY_CMD (0x87), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        goReady(params?: ICommandParamsBase): IBuffer;
    }
}
export {};
