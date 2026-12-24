declare module "../../command_core.js" {
    interface IBuffer {
        /**
         * Set the total calories goal of a public CSAFE workout. The spec notes that on the PM
         * a power goal (setPower) is enough to set the target pace for all display units.
         *
         * Command: CSAFE_SETCALORIES_CMD (0x23), public CSAFE long command.
         * Sends: bytes 0-1, total calories (least significant byte first).
         * Response: none, only the status byte of the frame.
         */
        setTotalCalories(params: ICommandSetStandardValue): IBuffer;
    }
}
export {};
