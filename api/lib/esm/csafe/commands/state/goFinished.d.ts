declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Move the public CSAFE state machine to the finished state.
         *
         * Command: CSAFE_GOFINISHED_CMD (0x86), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        goFinished(params?: ICommandParamsBase): IBuffer;
    }
}
export {};
