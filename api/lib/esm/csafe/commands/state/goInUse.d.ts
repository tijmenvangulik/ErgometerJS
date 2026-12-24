declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Move the public CSAFE state machine to the in use state. On the PM this is also allowed
         * from the ready state (besides idle and have id).
         *
         * Command: CSAFE_GOINUSE_CMD (0x85), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        goInUse(params?: ICommandParamsBase): IBuffer;
    }
}
export {};
