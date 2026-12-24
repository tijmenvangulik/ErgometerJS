declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the state timeout: the delay between entering the have id state and going back
         * to the idle state (default 10 seconds).
         *
         * Command: CSAFE_SETTIMEOUT_CMD (0x13), public CSAFE long command.
         * Sends: byte 0, state timeout.
         * Response: none, only the status byte of the frame.
         */
        setTimeout(params: ICommandSetStandardValue): IBuffer;
    }
}
export {};
