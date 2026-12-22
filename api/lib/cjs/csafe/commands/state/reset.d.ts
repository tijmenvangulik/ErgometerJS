declare module "../../command_core.js" {
    interface IBuffer {
        /** reset the public csafe state machine */
        reset(params?: ICommandParamsBase): IBuffer;
    }
}
export {};
