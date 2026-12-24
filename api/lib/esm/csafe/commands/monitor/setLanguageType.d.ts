declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the language of the PM.
         *
         * Command: CSAFE_PM_SET_LANGUAGETYPE (0x23), C2 proprietary, sent in the CSAFE_SETPMCFG_CMD (0x76) wrapper.
         * Sends: byte 0, language type. The spec does not list the values.
         * Response: none, only the status byte of the frame.
         */
        setLanguageType(params: ICommandSetStandardValue): IBuffer;
    }
}
export {};
