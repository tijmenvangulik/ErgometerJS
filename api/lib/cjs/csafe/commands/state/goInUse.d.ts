declare module "../../command_core.js" {
    interface IBuffer {
        goInUse(params?: ICommandParamsBase): IBuffer;
    }
}
export {};
