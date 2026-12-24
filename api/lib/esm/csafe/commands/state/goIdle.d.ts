declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Move the public CSAFE state machine to the idle state.
         *
         * Command: CSAFE_GOIDLE_CMD (0x82), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        goIdle(params?: ICommandParamsBase): IBuffer;
    }
}
export {};
