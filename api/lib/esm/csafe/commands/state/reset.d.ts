declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Reset the public CSAFE state machine.
         *
         * Command: CSAFE_RESET_CMD (0x81), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        reset(params?: ICommandParamsBase): IBuffer;
    }
}
export {};
