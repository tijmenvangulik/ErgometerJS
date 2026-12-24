declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Public CSAFE state machine command BADID.
         *
         * Command: CSAFE_BADID_CMD (0x88), public CSAFE short command.
         * Response: none, only the status byte of the frame.
         */
        badId(params?: ICommandParamsBase): IBuffer;
    }
}
export {};
