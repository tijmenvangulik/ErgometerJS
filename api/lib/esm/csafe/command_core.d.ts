/**
 * Created by tijmen on 19-01-16.
 *
 * Extensible frame work so you can add your own csafe commands to the buffer
 *
 * this is the core, you do not have to change this code.
 *
 */
import type { ErrorHandler } from "../monitorBase.js";
import type { PerformanceMonitorBase } from "../performancemonitorBase.js";
export declare enum SlaveState {
    ERROR = 0,
    READY = 1,
    IDLE = 2,
    HAVEID = 3,
    INUSE = 5,
    PAUZED = 6,
    FINISHED = 7,
    MANUAL = 8,
    OFFLINE = 9
}
export declare enum PrevFrameState {
    OK = 0,
    REJECT = 1,
    BAD = 2,
    NOT_READY = 3
}
export interface ICommandParamsBase {
    onError?: ErrorHandler;
    onDataReceived?: (data: any) => void;
}
export interface IRawCommand {
    waitForResponse: boolean;
    command: number;
    detailCommand?: number;
    data?: number[];
    onDataReceived?: (data: DataView) => void;
    onError?: ErrorHandler;
    /** called with the status byte of the response frame when the frame ended without a reply for this command.
     * The PM answers some commands (like get status) with only the status byte of the frame. */
    onFrameStatus?: (statusByte: number) => void;
    responseBuffer?: IResponseBuffer;
}
export interface IBuffer {
    rawCommands: IRawCommand[];
    addRawCommand(info: IRawCommand): any;
    send(success?: () => void, error?: ErrorHandler): Promise<void>;
}
export interface IResponseBuffer {
    monitorStatus: SlaveState;
    prevFrameState: PrevFrameState;
    commands: IRawCommand[];
}
export interface ICommand {
    (buffer: IBuffer, monitor: PerformanceMonitorBase): void;
}
export declare class CommandManagager {
    private _commands;
    register(createCommand: ICommand): void;
    apply(buffer: IBuffer, monitor: PerformanceMonitorBase): void;
}
export declare var commandManager: CommandManagager;
export interface ICommandSetStandardValue extends ICommandParamsBase {
    value: number;
}
export declare function registerStandardSet<T extends ICommandParamsBase>(functionName: string, command: number, setParams: (params: T) => number[]): void;
export declare function registerStandardSetConfig<T extends ICommandParamsBase>(functionName: string, command: number, setParams: (params: T) => number[]): void;
export declare function registerStandardGetConfig<T extends ICommandParamsBase, U>(functionName: string, detailCommand: number, converter: (data: DataView) => U): void;
export declare function registerStandardShortGet<T extends ICommandParamsBase, U>(functionName: string, command: number, converter: (data: DataView) => U): void;
export declare function registerStandardProprietarySetConfig<T extends ICommandParamsBase>(functionName: string, command: number, setParams: (params: T) => number[]): void;
export declare function registerStandardProprietarySetData<T extends ICommandParamsBase>(functionName: string, command: number, setParams: (params: T) => number[]): void;
export declare function registerStandardProprietarySetConfigResponse<T extends ICommandParamsBase, U>(functionName: string, command: number, setParams: (params: T) => number[], converter: (data: DataView) => U): void;
export declare function registerStandardProprietaryGetConfig<T extends ICommandParamsBase, U>(functionName: string, detailCommand: number, converter: (data: DataView) => U, getParams?: (params: T) => number[]): void;
export declare function registerStandardProprietaryGetData<T extends ICommandParamsBase, U>(functionName: string, detailCommand: number, converter: (data: DataView) => U, getParams?: (params: T) => number[]): void;
export declare function registerStandardShortCommand<T extends ICommandParamsBase>(functionName: string, command: number): void;
/** read a fixed length ascii string, trailing zero bytes and spaces are removed */
export declare function readAscii(data: DataView, offset: number, length: number): string;
/** convert a string to a fixed length ascii byte array, padded with zeros */
export declare function asciiToBytes(value: string, length: number): number[];
/** a 4 byte value as an array of bytes, most significant byte first */
export declare function uint32ToBytesMSB(value: number): number[];
/** a 2 byte value as an array of bytes, most significant byte first */
export declare function uint16ToBytesMSB(value: number): number[];
