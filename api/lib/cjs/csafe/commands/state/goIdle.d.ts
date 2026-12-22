declare module "../../command_core.js" {
    interface IBuffer {
        goIdle(params?: ICommandParamsBase): IBuffer;
    }
}
export {};
